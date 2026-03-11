/**
 * tailwind-styled-v4 — Bundle Size Analyzer
 *
 * Analisis ukuran bundle setelah build.
 * Melaporkan: total size, per-file breakdown, gzip estimate,
 * tree-shaking effectiveness, dan perbandingan dengan target.
 *
 * Run setelah `npm run build`:
 *   ts-node scripts/analyze-bundle.ts
 *   # atau
 *   node scripts/analyze-bundle.js
 *
 * Output:
 *   ✓ bundle analysis di konsol
 *   ✓ bundle-report.json untuk CI/CD artifacts
 */

import fs   from "fs"
import path from "path"
import zlib from "zlib"

// ─────────────────────────────────────────────────────────────────────────────
// Config
// ─────────────────────────────────────────────────────────────────────────────

const DIST_DIR = path.resolve(__dirname, "../dist")

// Target sizes untuk CI threshold check
const SIZE_TARGETS = {
  // Runtime bundle (index.js) — target ≤ 8kb gzip
  "index.js":            { gzip: 8_000,  note: "Main runtime" },
  "index.mjs":           { gzip: 8_000,  note: "ESM runtime" },
  // Compiler sub-path (Node.js only, tidak di-bundle ke frontend)
  "compiler/index.js":   { gzip: 15_000, note: "Compiler (Node.js only)" },
  "compiler/index.mjs":  { gzip: 15_000, note: "Compiler ESM" },
  // Webpack loader — kecil
  "webpack-loader.js":   { gzip: 2_000,  note: "Webpack loader" },
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function gzipSize(content: Buffer): number {
  return zlib.gzipSync(content, { level: 9 }).byteLength
}

function brotliSize(content: Buffer): number {
  try {
    return zlib.brotliCompressSync(content).byteLength
  } catch {
    return -1  // brotli tidak tersedia di Node < 10.16
  }
}

function formatBytes(bytes: number): string {
  if (bytes < 1_000)       return `${bytes} B`
  if (bytes < 1_000_000)  return `${(bytes / 1_000).toFixed(1)} kB`
  return `${(bytes / 1_000_000).toFixed(2)} MB`
}

function pct(part: number, total: number): string {
  return total > 0 ? `${Math.round((part / total) * 100)}%` : "—"
}

// ─────────────────────────────────────────────────────────────────────────────
// Scanner
// ─────────────────────────────────────────────────────────────────────────────

interface FileStats {
  path:      string
  raw:       number
  gzip:      number
  brotli:    number
  isType:    boolean
}

interface BundleReport {
  timestamp:   string
  totalRaw:    number
  totalGzip:   number
  totalBrotli: number
  files:       FileStats[]
  targets:     Record<string, { target: number; actual: number; pass: boolean; note: string }>
  summary:     string
}

function analyzeBundle(): BundleReport {
  if (!fs.existsSync(DIST_DIR)) {
    console.error(`\n[analyze-bundle] dist/ not found. Run \`npm run build\` first.\n`)
    process.exit(1)
  }

  const files: FileStats[] = []
  let totalRaw = 0, totalGzip = 0, totalBrotli = 0

  // Recursively scan dist/
  function scan(dir: string): void {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const abs = path.join(dir, entry.name)
      if (entry.isDirectory()) { scan(abs); continue }

      const isType = entry.name.endsWith(".d.ts")
      const isMap  = entry.name.endsWith(".map")
      if (isMap) continue  // skip source maps

      const content = fs.readFileSync(abs)
      const raw     = content.byteLength
      const gz      = isType ? 0 : gzipSize(content)
      const br      = isType ? 0 : brotliSize(content)

      files.push({
        path:   path.relative(DIST_DIR, abs),
        raw,
        gzip:   gz,
        brotli: br,
        isType,
      })

      if (!isType) {
        totalRaw    += raw
        totalGzip   += gz
        if (br > 0) totalBrotli += br
      }
    }
  }

  scan(DIST_DIR)
  files.sort((a, b) => b.gzip - a.gzip)

  // Target checks
  const targetResults: BundleReport["targets"] = {}
  for (const [file, { gzip: target, note }] of Object.entries(SIZE_TARGETS)) {
    const stats = files.find(f => f.path === file)
    if (stats) {
      targetResults[file] = {
        target,
        actual: stats.gzip,
        pass:   stats.gzip <= target,
        note,
      }
    }
  }

  const allPass = Object.values(targetResults).every(r => r.pass)

  return {
    timestamp:   new Date().toISOString(),
    totalRaw,
    totalGzip,
    totalBrotli,
    files,
    targets:     targetResults,
    summary:     allPass ? "ALL TARGETS MET ✓" : "SOME TARGETS EXCEEDED ✗",
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Report printer
// ─────────────────────────────────────────────────────────────────────────────

function printReport(report: BundleReport): void {
  const W = 65
  const line = "─".repeat(W)

  console.log(`\ntailwind-styled-v4 — Bundle Analysis`)
  console.log(`Generated: ${report.timestamp}`)
  console.log(line)

  // ── File breakdown ──────────────────────────────────────────────────────────
  const runtimeFiles = report.files.filter(f => !f.isType && f.gzip > 0)

  console.log(`\n  FILE                               RAW       GZIP     BROTLI`)
  console.log(`  ${"─".repeat(W - 2)}`)

  for (const f of runtimeFiles) {
    const name  = f.path.padEnd(36)
    const raw   = formatBytes(f.raw).padStart(8)
    const gz    = formatBytes(f.gzip).padStart(8)
    const br    = f.brotli > 0 ? formatBytes(f.brotli).padStart(8) : "       —"
    console.log(`  ${name} ${raw}  ${gz}  ${br}`)
  }

  // Type files
  const typeFiles = report.files.filter(f => f.isType)
  if (typeFiles.length > 0) {
    console.log(`\n  Type definitions (${typeFiles.length} files, not bundled):`)
    for (const f of typeFiles) {
      console.log(`    ${f.path.padEnd(40)} ${formatBytes(f.raw).padStart(8)}`)
    }
  }

  // ── Totals ──────────────────────────────────────────────────────────────────
  console.log(`\n  ${line}`)
  console.log(`  TOTAL (runtime only)`)
  console.log(`    Raw:    ${formatBytes(report.totalRaw)}`)
  console.log(`    Gzip:   ${formatBytes(report.totalGzip)}`)
  if (report.totalBrotli > 0) {
    console.log(`    Brotli: ${formatBytes(report.totalBrotli)}`)
  }

  // ── Target checks ──────────────────────────────────────────────────────────
  console.log(`\n  TARGET CHECKS`)
  console.log(`  ${"─".repeat(W - 2)}`)

  let allPass = true
  for (const [file, r] of Object.entries(report.targets)) {
    const icon   = r.pass ? "✓" : "✗"
    const status = r.pass ? "PASS" : "FAIL"
    const diff   = r.actual - r.target
    const diffStr = diff > 0 ? `(+${formatBytes(diff)} over target)` : `(${formatBytes(-diff)} under target)`
    console.log(
      `  ${icon} ${status}  ${file.padEnd(28)} ` +
      `gzip: ${formatBytes(r.actual).padStart(7)} / ${formatBytes(r.target).padStart(7)}  ${diffStr}`
    )
    if (!r.pass) allPass = false
  }

  // ── Tree-shaking comparison ─────────────────────────────────────────────────
  const mainFile = report.files.find(f => f.path === "index.js" || f.path === "index.mjs")
  if (mainFile) {
    const fullBundle = report.totalGzip
    const mainOnly   = mainFile.gzip
    console.log(`\n  TREE-SHAKING OPPORTUNITY`)
    console.log(`    Full bundle gzip:    ${formatBytes(fullBundle)}`)
    console.log(`    Main runtime gzip:   ${formatBytes(mainOnly)}`)
    console.log(`    Compiler overhead:   ${formatBytes(fullBundle - mainOnly)} (Node.js only, not sent to browser)`)
    console.log(`    Browser receives:    ${formatBytes(mainOnly)} (with tree-shaking)`)
  }

  // ── Summary ─────────────────────────────────────────────────────────────────
  console.log(`\n  ${allPass ? "✅" : "❌"} ${report.summary}\n`)

  if (!allPass) {
    console.log(`  To reduce bundle size:`)
    console.log(`    1. Move large helpers to compiler/ (Node.js only)`)
    console.log(`    2. Split propEngine into smaller modules`)
    console.log(`    3. Use dynamic imports for plugins`)
    console.log(`    4. Enable tsup \`treeshake: true\` and \`splitting: true\`\n`)
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────

const report = analyzeBundle()
printReport(report)

// Write JSON report for CI artifacts
const reportPath = path.resolve(__dirname, "../bundle-report.json")
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2))
console.log(`  Report saved: bundle-report.json\n`)

// Exit with error code if targets not met (for CI)
const allPass = Object.values(report.targets).every(r => r.pass)
if (!allPass) process.exit(1)
