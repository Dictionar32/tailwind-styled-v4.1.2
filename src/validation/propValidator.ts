/**
 * tailwind-styled-v4 — Prop Validator
 *
 * Runtime validation untuk variant props.
 * Memberikan error messages yang jelas ketika value tidak valid.
 *
 * Aktif di development saja (process.env.NODE_ENV !== 'production').
 * Di production = no-op, zero overhead.
 *
 * @example
 * // Dev: error langsung di konsol dengan hint yang jelas
 * <Button variant="invalid" />
 * // [tw-error] Invalid prop "variant"="invalid" on <button>
 * //   Expected one of: "primary" | "ghost" | "danger"
 * //   Got: "invalid"
 */

const IS_DEV =
  typeof process !== "undefined" && process.env.NODE_ENV !== "production"

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ValidationSchema {
  tag:               string
  variants?:         Record<string, Record<string, string>>
  customValidators?: Record<string, (v: unknown) => string | null>
}

export interface ValidationResult {
  valid:    boolean
  errors:   string[]
  warnings: string[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant prop validator
// ─────────────────────────────────────────────────────────────────────────────

const VALID_SCREENS = new Set(["base", "sm", "md", "lg", "xl", "2xl"])

const KNOWN_TW_PROPS = new Set([
  "p","px","py","pt","pb","pl","pr",
  "m","mx","my","mt","mb","ml","mr",
  "gap","gapX","gapY","spaceX","spaceY",
  "w","h","size","minW","maxW","minH","maxH",
  "bg","text","border","ring","fill","stroke","accent","caret","divide",
  "font","fontSize","leading","tracking","align","truncate","lineClamp",
  "flex","flexDir","items","justify","wrap","grow","shrink","basis","self","place",
  "cols","rows","colSpan","rowSpan","colStart","colEnd","rowStart","rowEnd",
  "display","overflow","overflowX","overflowY","pos","z",
  "top","right","bottom","left","inset",
  "rounded","roundedT","roundedB","roundedL","roundedR",
  "borderWidth","borderStyle","outline",
  "opacity","shadow","blur","brightness","contrast",
  "saturate","grayscale","invert","backdrop",
  "transition","duration","ease","delay","animate",
  "cursor","select","pointer","touch",
  "sr","hidden","visible","aspect","object","scroll","container",
  // Boolean convenience
  "flex","grid","block","inline","hidden","truncate","underline","italic",
])

/**
 * Validate variant props against a schema.
 * Pure no-op in production.
 */
export function validateVariantProps(
  props:  Record<string, unknown>,
  schema: ValidationSchema
): ValidationResult {
  if (!IS_DEV) return { valid: true, errors: [], warnings: [] }

  const errors:   string[] = []
  const warnings: string[] = []
  const { tag, variants = {}, customValidators = {} } = schema

  // ── Variant key validation ─────────────────────────────────────────────────
  for (const [key, map] of Object.entries(variants)) {
    const value = props[key]
    if (value === undefined || value === null) continue

    const str    = String(value)
    const valid  = Object.keys(map)

    if (!valid.includes(str)) {
      errors.push(
        `[tw-error] Invalid prop "${key}"="${str}" on <${tag}>\n` +
        `  Expected one of: ${valid.map(v => `"${v}"`).join(" | ")}\n` +
        `  Got: "${str}"\n` +
        `  Hint: Add "${str}" to the variants config, or fix the typo.`
      )
    }
  }

  // ── Custom validators ─────────────────────────────────────────────────────
  for (const [key, fn] of Object.entries(customValidators)) {
    const msg = fn(props[key])
    if (msg) errors.push(`[tw-error] ${msg}`)
  }

  // ── Suspicious spacing values ─────────────────────────────────────────────
  const SPACING_PROPS = new Set(["p","px","py","pt","pb","pl","pr","m","mx","my","mt","mb","ml","mr","gap"])
  for (const key of SPACING_PROPS) {
    const v = props[key]
    if (typeof v === "number" && v > 96) {
      warnings.push(
        `[tw-warn] Prop "${key}"=${v} exceeds Tailwind spacing scale max (96).\n` +
        `  Use arbitrary values: ${key}="[${v}px]" for custom sizes.`
      )
    }
  }

  // ── Responsive object screen names ────────────────────────────────────────
  for (const [key, value] of Object.entries(props)) {
    if (typeof value !== "object" || !value || Array.isArray(value)) continue
    const unknownScreens = Object.keys(value as object).filter(s => !VALID_SCREENS.has(s))
    if (unknownScreens.length > 0) {
      warnings.push(
        `[tw-warn] Unknown screen(s) in "${key}" responsive object: ${unknownScreens.map(s=>`"${s}"`).join(", ")}\n` +
        `  Valid screens: "base" | "sm" | "md" | "lg" | "xl" | "2xl"`
      )
    }
  }

  if (IS_DEV) {
    errors.forEach(e => console.error(e))
    warnings.forEach(w => console.warn(w))
  }

  return { valid: errors.length === 0, errors, warnings }
}

/**
 * Build reusable validation schema from component config.
 */
export function buildSchema(
  tag:      string,
  variants: Record<string, Record<string, string>> = {}
): ValidationSchema {
  return { tag, variants }
}

export { KNOWN_TW_PROPS, VALID_SCREENS }
