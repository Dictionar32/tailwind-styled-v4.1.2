/**
 * tailwind-styled-v4 — SWC Plugin / Next.js Transform
 *
 * Integrates with Next.js compiler (SWC-based) via next.config.ts.
 * Supports both Webpack and Turbopack (Next.js 15.3+).
 *
 * Usage in next.config.ts:
 * ─────────────────────────────────────────────────────────────
 * import { withTailwindStyled } from "tailwind-styled-v4/compiler"
 *
 * const nextConfig = withTailwindStyled({
 *   mode: "zero-runtime",
 *   addDataAttr: true,
 *   generateHash: true,
 * })({
 *   // ...your Next.js config
 * })
 *
 * export default nextConfig
 * ─────────────────────────────────────────────────────────────
 *
 * What it does at build time:
 *   BEFORE: const Box = tw.div`p-4 bg-zinc-900 rounded-xl`
 *   AFTER:  const Box = styled.div.attrs(()=>({className:"p-4 bg-zinc-900 rounded-xl"}))`
 *
 * Turbopack support (Next.js 15.3+):
 * ─────────────────────────────────────────────────────────────
 * Turbopack does not support webpack loaders. Instead it uses
 * experimental.turbopack.rules. withTailwindStyled automatically
 * detects and configures both bundlers.
 */

import { transformTw, shouldProcess } from "./transformTw"
import type { TransformOptions } from "./transformTw"
import { extractTwClasses } from "./transformTw"
import fs from "fs"
import path from "path"

export interface SwcPluginOptions extends TransformOptions {
  /**
   * Directories to scan for class extraction (safelist generation).
   * Defaults to ["src", "app", "pages", "components"]
   */
  scanDirs?: string[]

  /**
   * Output path for generated safelist JSON.
   * Defaults to "tailwind.safelist.json"
   */
  safelistOutput?: string

  /**
   * Whether to generate the safelist file on each build.
   * Defaults to true
   */
  generateSafelist?: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Turbopack loader handler (Next.js 15.3+)
// Called by Turbopack via experimental.turbopack.rules as a Node.js module.
// The exported function receives { source, resourcePath } and returns { code }.
// ─────────────────────────────────────────────────────────────────────────────

export function turbopackTransform(
  source: string,
  resourcePath: string,
  opts: TransformOptions = {}
): { code: string } {
  if (!shouldProcess(resourcePath)) return { code: source }
  const result = transformTw(source, { ...opts, filepath: resourcePath })
  return { code: result.code }
}

// ─────────────────────────────────────────────────────────────────────────────
// Build Turbopack rules config
// ─────────────────────────────────────────────────────────────────────────────

function buildTurbopackRules(opts: TransformOptions): Record<string, any> {
  const loaderPath = require.resolve("./turbopackLoader")
  const rule = {
    loaders: [
      {
        loader: loaderPath,
        options: opts,
      },
    ],
    as: "*.tsx",
  }

  return {
    "*.{ts,tsx,js,jsx}": rule,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Next.js higher-order config wrapper
// ─────────────────────────────────────────────────────────────────────────────

export function withTailwindStyled(pluginOpts: SwcPluginOptions = {}) {
  const {
    mode             = process.env.NODE_ENV === "production" ? "zero-runtime" : "runtime",
    addDataAttr      = process.env.NODE_ENV !== "production",
    generateHash     = true,
    generateSafelist = true,
    safelistOutput   = "tailwind.safelist.json",
    scanDirs         = ["src", "app", "pages", "components"],
    ...transformOpts
  } = pluginOpts

  const loaderOpts: TransformOptions = { mode, addDataAttr, generateHash, ...transformOpts }

  return function (nextConfig: Record<string, any> = {}) {
    // ── Turbopack rules (Next.js 15.3+) ─────────────────────────────────
    const existingTurbopack = nextConfig.experimental?.turbopack ?? {}
    const existingRules     = existingTurbopack.rules ?? {}
    const turboRules        = buildTurbopackRules(loaderOpts)

    const merged: Record<string, any> = {
      ...nextConfig,

      experimental: {
        ...nextConfig.experimental,
        turbopack: {
          ...existingTurbopack,
          rules: {
            ...existingRules,
            ...turboRules,
          },
        },
      },

      // ── Webpack (fallback for non-turbopack builds) ──────────────────
      webpack(webpackConfig: any, context: any) {
        webpackConfig.module.rules.push({
          test: /\.(tsx|ts|jsx|js)$/,
          exclude: /node_modules/,
          use: [
            {
              loader: require.resolve("./webpackLoader"),
              options: loaderOpts,
            },
          ],
        })

        if (generateSafelist && !context.dev) {
          runSafelistGeneration({
            scanDirs,
            outputPath: safelistOutput,
            cwd: context.dir ?? process.cwd(),
          })
        }

        if (typeof nextConfig.webpack === "function") {
          return nextConfig.webpack(webpackConfig, context)
        }

        return webpackConfig
      },
    }

    return merged
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Standalone file transform (used by webpack loader + CLI)
// ─────────────────────────────────────────────────────────────────────────────

export function swcTransformFile(
  source: string,
  filepath: string,
  opts: TransformOptions = {}
): string {
  if (!shouldProcess(filepath)) return source

  const result = transformTw(source, { ...opts, filepath })
  return result.code
}

// ─────────────────────────────────────────────────────────────────────────────
// Safelist generation
// ─────────────────────────────────────────────────────────────────────────────

interface SafelistOptions {
  scanDirs: string[]
  outputPath: string
  cwd: string
}

function scanDirectory(dir: string): string[] {
  if (!fs.existsSync(dir)) return []

  const results: string[] = []
  const entries = fs.readdirSync(dir, { withFileTypes: true })

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!["node_modules", ".next", ".git", "dist"].includes(entry.name)) {
        results.push(...scanDirectory(fullPath))
      }
    } else if (/\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      results.push(fullPath)
    }
  }

  return results
}

export function runSafelistGeneration(opts: SafelistOptions): void {
  const { scanDirs, outputPath, cwd } = opts

  const allClasses = new Set<string>()

  for (const dir of scanDirs) {
    const absDir = path.resolve(cwd, dir)
    const files  = scanDirectory(absDir)

    for (const file of files) {
      try {
        const source  = fs.readFileSync(file, "utf-8")
        const classes = extractTwClasses(source)
        classes.forEach(c => allClasses.add(c))
      } catch {
        // Skip unreadable files
      }
    }
  }

  const sorted    = Array.from(allClasses).sort()
  const absOutput = path.resolve(cwd, outputPath)

  fs.writeFileSync(
    absOutput,
    JSON.stringify({ safelist: sorted, count: sorted.length, generatedAt: new Date().toISOString() }, null, 2)
  )

  console.log(`[tailwind-styled-v4] ✓ Safelist: ${sorted.length} classes → ${absOutput}`)
}

// ─────────────────────────────────────────────────────────────────────────────
// Direct transform function (backward compat + testing)
// ─────────────────────────────────────────────────────────────────────────────

export function swcPlugin(source: string, opts: TransformOptions = {}): string {
  const result = transformTw(source, opts)
  return result.code
}
