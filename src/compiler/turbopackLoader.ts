/**
 * tailwind-styled-v4 — Turbopack Loader
 *
 * Used internally by withTailwindStyled for Turbopack builds (Next.js 15.3+).
 * Turbopack loaders receive { source, resourcePath } and must return { code }.
 *
 * Unlike webpack loaders, Turbopack loaders:
 * - Are plain Node.js modules (no loader context / this binding)
 * - Must export a default function
 * - Must return synchronously
 * - Receive options via the loaders[].options field in turbopack.rules
 */

import { transformTw, shouldProcess } from "./transformTw"
import type { TransformOptions } from "./transformTw"

interface TurbopackLoaderContext {
  /** Absolute path of the file being transformed */
  resourcePath: string
}

/**
 * Turbopack loader entry point.
 * Signature matches the Turbopack custom loader API.
 */
export default function turbopackLoader(
  this: TurbopackLoaderContext,
  source: string,
  options: TransformOptions = {}
): { code: string } {
  const filepath = this.resourcePath

  if (!shouldProcess(filepath)) {
    return { code: source }
  }

  try {
    const result = transformTw(source, { ...options, filepath })
    return { code: result.code }
  } catch {
    // On transform error, return original source to avoid breaking the build.
    // Errors will surface as runtime issues rather than build failures.
    return { code: source }
  }
}
