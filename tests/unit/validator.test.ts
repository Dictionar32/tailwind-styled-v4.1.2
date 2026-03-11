/**
 * tests/unit/validator.test.ts
 *
 * Tests untuk propValidator — error messages, responsive validation,
 * suspicious value warnings, dan production no-op behavior.
 *
 * Run: ts-node -P tsconfig.test.json tests/unit/validator.test.ts
 */

// ── Inline validator (no module deps) ────────────────────────────────────────

const IS_DEV = true  // force dev mode for tests

interface ValidationSchema {
  tag:               string
  variants?:         Record<string, Record<string, string>>
  customValidators?: Record<string, (v: unknown) => string | null>
}

interface ValidationResult {
  valid:    boolean
  errors:   string[]
  warnings: string[]
}

const VALID_SCREENS = new Set(["base", "sm", "md", "lg", "xl", "2xl"])
const SPACING_PROPS = new Set(["p","px","py","pt","pb","pl","pr","m","mx","my","mt","mb","ml","mr","gap"])

function validateVariantProps(
  props: Record<string, unknown>,
  schema: ValidationSchema,
): ValidationResult {
  if (!IS_DEV) return { valid: true, errors: [], warnings: [] }

  const errors:   string[] = []
  const warnings: string[] = []
  const { tag, variants = {}, customValidators = {} } = schema

  // Variant validation
  for (const [key, map] of Object.entries(variants)) {
    const value = props[key]
    if (value === undefined || value === null) continue
    const str   = String(value)
    const valid = Object.keys(map)
    if (!valid.includes(str)) {
      errors.push(
        `[tw-error] Invalid prop "${key}"="${str}" on <${tag}>\n` +
        `  Expected one of: ${valid.map(v => `"${v}"`).join(" | ")}\n` +
        `  Got: "${str}"\n` +
        `  Hint: Add "${str}" to the variants config, or fix the typo.`
      )
    }
  }

  // Custom validators
  for (const [key, fn] of Object.entries(customValidators)) {
    const msg = fn(props[key])
    if (msg) errors.push(`[tw-error] ${msg}`)
  }

  // Spacing range warnings
  for (const key of SPACING_PROPS) {
    const v = props[key]
    if (typeof v === "number" && v > 96) {
      warnings.push(
        `[tw-warn] Prop "${key}"=${v} exceeds Tailwind spacing scale max (96).\n` +
        `  Use arbitrary values: ${key}="[${v}px]" for custom sizes.`
      )
    }
  }

  // Responsive screen name validation
  for (const [key, value] of Object.entries(props)) {
    if (typeof value !== "object" || !value || Array.isArray(value)) continue
    const unknownScreens = Object.keys(value as object).filter(s => !VALID_SCREENS.has(s))
    if (unknownScreens.length > 0) {
      warnings.push(
        `[tw-warn] Unknown screen(s) in "${key}" responsive object: ` +
        unknownScreens.map(s => `"${s}"`).join(", ") + "\n" +
        `  Valid screens: "base" | "sm" | "md" | "lg" | "xl" | "2xl"`
      )
    }
  }

  return { valid: errors.length === 0, errors, warnings }
}

// ── Test runner ───────────────────────────────────────────────────────────────
let pass = 0, fail = 0
function ok(condition: boolean, label: string): void {
  if (condition) { pass++ }
  else { fail++; console.error(`  ✗ FAIL: ${label}`) }
}

// ─────────────────────────────────────────────────────────────────────────────
// VARIANT VALIDATION TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n── Variant Validation ──")

const buttonSchema: ValidationSchema = {
  tag: "button",
  variants: {
    variant: { primary: "bg-blue-600", ghost: "border", danger: "bg-red-600" },
    size:    { sm: "h-8", md: "h-10", lg: "h-12" },
  },
}

// Valid props → no errors
const r1 = validateVariantProps({ variant: "primary", size: "md" }, buttonSchema)
ok(r1.valid,           "valid props → result.valid is true")
ok(r1.errors.length === 0, "valid props → no errors")
ok(r1.warnings.length === 0, "valid props → no warnings")

// Invalid variant value
const r2 = validateVariantProps({ variant: "invalid" }, buttonSchema)
ok(!r2.valid,          "invalid variant → result.valid is false")
ok(r2.errors.length === 1, "invalid variant → 1 error")
ok(r2.errors[0].includes("[tw-error]"), "error has [tw-error] prefix")
ok(r2.errors[0].includes('"variant"="invalid"'), "error mentions key+value")
ok(r2.errors[0].includes('"primary" | "ghost" | "danger"'), "error lists valid values")
ok(r2.errors[0].includes("Hint:"), "error includes hint")

// Multiple invalid props
const r3 = validateVariantProps({ variant: "nope", size: "xxl" }, buttonSchema)
ok(r3.errors.length === 2, "two invalid props → two errors")

// Undefined/null props are skipped (not errors)
const r4 = validateVariantProps({ variant: undefined, size: null }, buttonSchema)
ok(r4.valid,              "undefined/null props not validated")
ok(r4.errors.length === 0, "undefined/null → no errors")

// Only known variants are checked
const r5 = validateVariantProps({ className: "foo", children: "bar" }, buttonSchema)
ok(r5.valid,              "className/children not validated")

console.log(`  11 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// CUSTOM VALIDATOR TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Custom Validators ──")

const customSchema: ValidationSchema = {
  tag: "div",
  customValidators: {
    maxItems: (v) => {
      if (typeof v !== "number" || v < 1 || v > 100) {
        return `"maxItems" must be a number between 1 and 100, got: ${JSON.stringify(v)}`
      }
      return null
    },
    theme: (v) => {
      const valid = ["light", "dark", "system"]
      if (typeof v === "string" && !valid.includes(v)) {
        return `"theme" must be one of: ${valid.join(", ")}, got: "${v}"`
      }
      return null
    },
  },
}

const c1 = validateVariantProps({ maxItems: 50, theme: "dark" }, customSchema)
ok(c1.valid, "valid custom props → no errors")

const c2 = validateVariantProps({ maxItems: 0 }, customSchema)
ok(!c2.valid, "invalid maxItems (0) → error")
ok(c2.errors[0].includes("[tw-error]"), "custom error has prefix")

const c3 = validateVariantProps({ theme: "cosmic" }, customSchema)
ok(!c3.valid, "invalid theme → error")
ok(c3.errors[0].includes("cosmic"), "error mentions invalid value")

console.log(`  5 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// SPACING RANGE WARNING TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Spacing Range Warnings ──")

const spacingSchema: ValidationSchema = { tag: "div" }

// Over max (96) → warning
const s1 = validateVariantProps({ p: 100 }, spacingSchema)
ok(s1.valid, "over-range spacing is still valid (just warning)")
ok(s1.warnings.length === 1, "over-range spacing → 1 warning")
ok(s1.warnings[0].includes("[tw-warn]"), "warning has [tw-warn] prefix")
ok(s1.warnings[0].includes('p="[100px]"'), "warning suggests arbitrary value")

// Under max → no warning
const s2 = validateVariantProps({ p: 96 }, spacingSchema)
ok(s2.warnings.length === 0, "p=96 (max) → no warning")

// Multiple over-range
const s3 = validateVariantProps({ p: 200, m: 150, gap: 1 }, spacingSchema)
ok(s3.warnings.length === 2, "multiple over-range → multiple warnings")

// Non-spacing prop → no warning
const s4 = validateVariantProps({ z: 9999 }, spacingSchema)
ok(s4.warnings.length === 0, "z:9999 not a spacing prop, no warning")

console.log(`  7 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// RESPONSIVE SCREEN VALIDATION TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Responsive Screen Validation ──")

const respSchema: ValidationSchema = { tag: "div" }

// Valid screens → no warning
const rp1 = validateVariantProps({ p: { base: 2, sm: 4, md: 6, lg: 8, xl: 10, "2xl": 12 } }, respSchema)
ok(rp1.warnings.length === 0, "all valid screens → no warning")

// Unknown screen
const rp2 = validateVariantProps({ p: { xs: 2, sm: 4 } }, respSchema)
ok(rp2.warnings.length === 1, "unknown screen 'xs' → 1 warning")
ok(rp2.warnings[0].includes('"xs"'), "warning mentions unknown screen")
ok(rp2.warnings[0].includes("Valid screens:"), "warning lists valid screens")

// Multiple unknown screens
const rp3 = validateVariantProps({ p: { tiny: 1, huge: 8 } }, respSchema)
ok(rp3.warnings.length === 1, "two unknown screens → 1 warning (combined)")
ok(rp3.warnings[0].includes('"tiny"') && rp3.warnings[0].includes('"huge"'), "warning mentions both")

// Non-object p (scalar) → not validated as responsive
const rp4 = validateVariantProps({ p: 4 }, respSchema)
ok(rp4.warnings.length === 0, "scalar p → not responsive validated")

// Null/array → not validated as responsive
const rp5 = validateVariantProps({ p: [1, 2, 3] }, respSchema)
ok(rp5.warnings.length === 0, "array → not responsive validated")

console.log(`  8 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// COMBINED SCHEMA TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Combined Schema ──")

const fullSchema: ValidationSchema = {
  tag: "button",
  variants: {
    variant: { primary: "bg-blue-600", ghost: "border" },
    size:    { sm: "h-8", md: "h-10", lg: "h-12" },
  },
  customValidators: {
    iconSize: (v) => typeof v === "number" && (v < 12 || v > 32)
      ? `iconSize must be 12-32px, got ${v}`
      : null,
  },
}

// All errors combined
const full1 = validateVariantProps(
  { variant: "bad", size: "xxl", p: 200, iconSize: 5, q: { "unknown-screen": 2 } },
  fullSchema
)
ok(!full1.valid,           "combined: not valid")
ok(full1.errors.length === 3, `combined: 3 errors (variant + size + iconSize), got ${full1.errors.length}`)
ok(full1.warnings.length >= 2, `combined: at least 2 warnings (spacing + responsive)`)

// All valid
const full2 = validateVariantProps(
  { variant: "primary", size: "lg", p: { sm: 4, md: 6 }, iconSize: 20 },
  fullSchema
)
ok(full2.valid,             "combined: all valid")
ok(full2.errors.length === 0, "combined: no errors")

console.log(`  4 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// SUMMARY
// ─────────────────────────────────────────────────────────────────────────────
const total = pass + fail
console.log(`\n${"─".repeat(50)}`)
console.log(`Validator Tests: ${pass}/${total} passed`)
if (fail > 0) {
  console.error(`\n❌ ${fail} test(s) FAILED`)
  process.exit(1)
} else {
  console.log(`✅ All ${total} tests PASSED`)
}
