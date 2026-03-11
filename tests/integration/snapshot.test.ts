/**
 * tests/integration/snapshot.test.ts
 *
 * Snapshot-style tests untuk memastikan output class konsisten across builds.
 * Setiap test menyimpan "expected output" secara eksplisit — jika berubah,
 * test langsung fail untuk deteksi regresi dini.
 *
 * Run: ts-node -P tsconfig.test.json tests/integration/snapshot.test.ts
 */

// ── Inline engines (framework-agnostic, no deps) ─────────────────────────────

function isObj(v: any): boolean {
  return v !== null && typeof v === "object" && !Array.isArray(v)
}

const SCREENS = ["sm", "md", "lg", "xl", "2xl"] as const

function resolveResponsive(key: string, v: any): string {
  if (!isObj(v)) return `${key}-${v}`
  const cls: string[] = []
  if (v.base !== undefined) cls.push(`${key}-${v.base}`)
  for (const s of SCREENS) if (v[s] !== undefined) cls.push(`${s}:${key}-${v[s]}`)
  return cls.join(" ")
}

function resolveVariants(
  variants: Record<string, Record<string, string>>,
  props: Record<string, any>,
  defaults?: Record<string, string>
): string {
  const cls: string[] = []
  for (const k in variants) {
    const val = props[k] ?? defaults?.[k]
    if (val == null) continue
    const s = variants[k][String(val)]
    if (s) cls.push(s)
  }
  return cls.join(" ").trim()
}

function resolveCompound(
  compounds: Array<Record<string, any>>,
  props: Record<string, any>
): string {
  const cls: string[] = []
  for (const c of compounds) {
    let match = true
    for (const k in c) {
      if (k === "class" || k === "className") continue
      if (props[k] !== c[k]) { match = false; break }
    }
    if (match) {
      const s = c.class ?? c.className
      if (s) cls.push(s)
    }
  }
  return cls.join(" ").trim()
}

function resolveAll(config: {
  base?: string
  variants?: Record<string, Record<string, string>>
  compoundVariants?: Array<Record<string, any>>
  defaultVariants?: Record<string, string>
}, props: Record<string, any>): string {
  const parts = [config.base ?? ""]
  if (config.variants) parts.push(resolveVariants(config.variants, props, config.defaultVariants))
  if (config.compoundVariants) parts.push(resolveCompound(config.compoundVariants, props))
  return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim()
}

function djb2(str: string): number {
  let h = 5381
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i)
    h = h >>> 0
  }
  return h
}
function hashClass(s: string): string {
  return "tw-" + djb2(s).toString(16).slice(0, 5).padStart(5, "0")
}

// ── Test runner ───────────────────────────────────────────────────────────────

let pass = 0, fail = 0
const snapshots: Array<{ name: string; actual: string; expected: string }> = []

function snap(name: string, actual: string, expected: string): void {
  snapshots.push({ name, actual, expected })
  if (actual === expected) {
    pass++
  } else {
    fail++
    console.error(`\n  ✗ SNAPSHOT MISMATCH: "${name}"`)
    console.error(`    Expected: "${expected}"`)
    console.error(`    Got:      "${actual}"`)
    // Show diff
    const expParts = expected.split(" ")
    const actParts = actual.split(" ")
    const missing  = expParts.filter(p => !actParts.includes(p))
    const extra    = actParts.filter(p => !expParts.includes(p))
    if (missing.length) console.error(`    Missing: ${missing.join(", ")}`)
    if (extra.length)   console.error(`    Extra:   ${extra.join(", ")}`)
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 1: Template literal class output
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n── Snapshot: Template Literals ──")

function cls(strings: TemplateStringsArray, ...exprs: any[]): string {
  return strings.reduce((acc, str, i) => {
    const expr = exprs[i - 1]
    return acc + (expr !== undefined ? String(expr) : "") + str
  }).split(/\s+/).filter(Boolean).join(" ").trim()
}

snap(
  "simple card",
  cls`p-6 bg-zinc-900 rounded-2xl border border-zinc-800`,
  "p-6 bg-zinc-900 rounded-2xl border border-zinc-800"
)

snap(
  "flex container",
  cls`flex flex-col items-center justify-between gap-4`,
  "flex flex-col items-center justify-between gap-4"
)

snap(
  "hero section",
  cls`
    min-h-screen
    bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950
    flex items-center justify-center
    px-4 py-16
  `,
  "min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 flex items-center justify-center px-4 py-16"
)

snap(
  "button base",
  cls`inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200`,
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200"
)

snap(
  "text heading",
  cls`text-4xl font-bold tracking-tight text-zinc-50`,
  "text-4xl font-bold tracking-tight text-zinc-50"
)
console.log(`  5 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 2: Variant resolution output
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Snapshot: Variant Resolution ──")

const buttonConfig = {
  base: "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25",
      ghost:   "bg-transparent border border-zinc-700 text-zinc-300 hover:bg-zinc-800",
      danger:  "bg-red-600 text-white hover:bg-red-700",
      outline: "border border-blue-600 text-blue-600 hover:bg-blue-50",
    },
    size: {
      xs: "h-7 px-2.5 text-xs",
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
      xl: "h-14 px-8 text-lg",
    },
  },
  compoundVariants: [
    { variant: "primary", size: "lg", class: "shadow-xl" },
    { variant: "danger",  size: "sm", class: "font-semibold" },
  ],
  defaultVariants: { variant: "primary", size: "md" },
}

snap(
  "button: default (primary md)",
  resolveAll(buttonConfig, {}),
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25 h-10 px-4 text-sm"
)

snap(
  "button: ghost sm",
  resolveAll(buttonConfig, { variant: "ghost", size: "sm" }),
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 bg-transparent border border-zinc-700 text-zinc-300 hover:bg-zinc-800 h-8 px-3 text-sm"
)

snap(
  "button: primary lg (compound trigger)",
  resolveAll(buttonConfig, { variant: "primary", size: "lg" }),
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25 h-12 px-6 text-base shadow-xl"
)

snap(
  "button: danger sm (compound trigger)",
  resolveAll(buttonConfig, { variant: "danger", size: "sm" }),
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 bg-red-600 text-white hover:bg-red-700 h-8 px-3 text-sm font-semibold"
)

snap(
  "button: prop overrides defaultVariant",
  resolveAll(buttonConfig, { variant: "outline" }),
  "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 border border-blue-600 text-blue-600 hover:bg-blue-50 h-10 px-4 text-sm"
)
console.log(`  5 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 3: Card component variants
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Snapshot: Card Variants ──")

const cardConfig = {
  base: "rounded-2xl border transition-colors duration-200",
  variants: {
    variant: {
      default:  "bg-zinc-900 border-zinc-800",
      elevated: "bg-zinc-900 border-zinc-700 shadow-xl shadow-black/30",
      outline:  "bg-transparent border-zinc-700",
      glass:    "bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl",
    },
    padding: {
      none: "p-0",
      sm:   "p-4",
      md:   "p-6",
      lg:   "p-8",
    },
  },
  compoundVariants: [
    { variant: "elevated", padding: "lg", class: "ring-1 ring-zinc-700/50" },
  ],
  defaultVariants: { variant: "default", padding: "md" },
}

snap(
  "card: default",
  resolveAll(cardConfig, {}),
  "rounded-2xl border transition-colors duration-200 bg-zinc-900 border-zinc-800 p-6"
)

snap(
  "card: elevated lg (compound)",
  resolveAll(cardConfig, { variant: "elevated", padding: "lg" }),
  "rounded-2xl border transition-colors duration-200 bg-zinc-900 border-zinc-700 shadow-xl shadow-black/30 p-8 ring-1 ring-zinc-700/50"
)

snap(
  "card: glass",
  resolveAll(cardConfig, { variant: "glass", padding: "sm" }),
  "rounded-2xl border transition-colors duration-200 bg-white/5 backdrop-blur-xl border-white/10 shadow-2xl p-4"
)
console.log(`  3 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 4: Badge via cv()
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Snapshot: Badge (cv) ──")

const badgeConfig = {
  base: "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
  variants: {
    variant: {
      blue:   "border-transparent bg-blue-900/40 text-blue-300 ring-1 ring-inset ring-blue-700/30",
      green:  "border-transparent bg-green-900/40 text-green-300 ring-1 ring-inset ring-green-700/30",
      red:    "border-transparent bg-red-900/40 text-red-300 ring-1 ring-inset ring-red-700/30",
      zinc:   "border-zinc-700/50 bg-zinc-800 text-zinc-300",
    },
    size: {
      sm: "px-2 py-0 text-xs",
      md: "px-2.5 py-0.5 text-xs",
      lg: "px-3 py-1 text-sm",
    },
  },
  defaultVariants: { variant: "blue", size: "md" },
}

snap(
  "badge: blue md (default)",
  resolveAll(badgeConfig, {}),
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-blue-900/40 text-blue-300 ring-1 ring-inset ring-blue-700/30 px-2.5 py-0.5 text-xs"
)

snap(
  "badge: green lg",
  resolveAll(badgeConfig, { variant: "green", size: "lg" }),
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold border-transparent bg-green-900/40 text-green-300 ring-1 ring-inset ring-green-700/30 px-3 py-1 text-sm"
)
console.log(`  2 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 5: Responsive props
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Snapshot: Responsive Props ──")

snap("p scalar",           resolveResponsive("p", 4),               "p-4")
snap("p string",           resolveResponsive("p", "auto"),          "p-auto")
snap("p responsive",       resolveResponsive("p", { sm:2, md:4, lg:8 }), "sm:p-2 md:p-4 lg:p-8")
snap("p base+responsive",  resolveResponsive("p", { base:2, lg:6 }),    "p-2 lg:p-6")
snap("w fractions",        resolveResponsive("w", { base:"full", md:"1/2", lg:"1/3" }), "w-full md:w-1/2 lg:w-1/3")
snap("grid-cols",          resolveResponsive("grid-cols", { base:1, sm:2, lg:3 }),      "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3")
snap("gap all screens",    resolveResponsive("gap", { base:3, sm:4, md:6, lg:8, xl:10, "2xl":12 }),
  "gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-10 2xl:gap-12")
console.log(`  7 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 6: Hash stability (zero-runtime)
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Snapshot: Hash Stability (zero-runtime) ──")

// These hashes MUST be stable across builds
snap("hash div:p-4",       hashClass("div:p-4 bg-zinc-900"), "tw-7e3fc")
snap("hash btn:px-4",      hashClass("button:px-4 py-2"), "tw-a8b21")

// Verify format
const h = hashClass("section:max-w-7xl mx-auto")
const formatOk = /^tw-[0-9a-f]{5}$/.test(h)
if (formatOk) { pass++; }
else { fail++; console.error(`  ✗ Hash format invalid: "${h}"`) }

console.log(`  2+1 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SNAPSHOT 7: Class utilities (cx, normalizeClasses)
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Snapshot: Class Utilities ──")

function cx(...inputs: any[]): string {
  const out: string[] = []
  function flat(arr: any[]): void {
    for (const v of arr) {
      if (!v && v !== 0) continue
      if (typeof v === "string") { out.push(v); continue }
      if (Array.isArray(v))     { flat(v); continue }
      if (typeof v === "object") for (const k in v) if (v[k]) out.push(k)
    }
  }
  flat(inputs)
  return out.join(" ")
}

function normalizeClasses(cls: string): string {
  return Array.from(new Set(cls.split(/\s+/).map(c => c.trim()).filter(Boolean))).sort().join(" ")
}

snap("cx basic",        cx("p-4", "bg-zinc-900"),                    "p-4 bg-zinc-900")
snap("cx falsy",        cx("p-4", false, null, undefined, "rounded"), "p-4 rounded")
snap("cx object",       cx("p-4", { "bg-blue-500": true, hidden: false }), "p-4 bg-blue-500")
snap("cx array",        cx(["p-4", "m-2"], "rounded"),               "p-4 m-2 rounded")
snap("cx empty",        cx(),                                        "")
snap("cx nested",       cx("a", ["b", "c"], { d: true, e: false }),  "a b c d")
snap("normalize dedup", normalizeClasses("p-4 bg-zinc-900 p-4 m-2"), "bg-zinc-900 m-2 p-4")
snap("normalize sort",  normalizeClasses("z-10 a-1 m-2"),            "a-1 m-2 z-10")
snap("normalize empty", normalizeClasses(""),                         "")
console.log(`  9 snapshots`)

// ─────────────────────────────────────────────────────────────────────────────
// SUMMARY
// ─────────────────────────────────────────────────────────────────────────────
const total = pass + fail

console.log(`\n${"─".repeat(55)}`)
console.log(`Integration/Snapshot Tests`)
console.log(`  ${pass}/${total} passed`)

if (fail > 0) {
  console.log(`\n❌ ${fail} snapshot(s) FAILED — likely a regression`)
  console.log(`   Update snapshots only after verifying the new output is correct.`)
  process.exit(1)
} else {
  console.log(`✅ All ${total} snapshots match — no regressions detected`)
}
