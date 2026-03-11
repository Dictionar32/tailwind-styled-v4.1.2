/**
 * tests/unit/propEngine.unit.test.ts
 *
 * Comprehensive unit tests untuk semua 80+ prop resolvers.
 * Run: ts-node -P tsconfig.test.json tests/unit/propEngine.unit.test.ts
 */

// ── Inline engines (no styled-components dep) ─────────────────────────────────

function isObj(v: any): boolean {
  return v !== null && typeof v === "object" && !Array.isArray(v)
}

const SCREENS = ["sm", "md", "lg", "xl", "2xl"] as const

function resolveResponsive(key: string, value: any): string {
  if (!isObj(value)) return `${key}-${value}`
  const cls: string[] = []
  if (value.base !== undefined) cls.push(`${key}-${value.base}`)
  for (const s of SCREENS) if (value[s] !== undefined) cls.push(`${s}:${key}-${value[s]}`)
  return cls.join(" ")
}

type Resolver = (v: any) => string

const propMap: Record<string, Resolver> = {
  // Padding
  p:  v => resolveResponsive("p", v),
  px: v => resolveResponsive("px", v),
  py: v => resolveResponsive("py", v),
  pt: v => resolveResponsive("pt", v),
  pb: v => resolveResponsive("pb", v),
  pl: v => resolveResponsive("pl", v),
  pr: v => resolveResponsive("pr", v),
  // Margin
  m:  v => resolveResponsive("m", v),
  mx: v => resolveResponsive("mx", v),
  my: v => resolveResponsive("my", v),
  mt: v => resolveResponsive("mt", v),
  mb: v => resolveResponsive("mb", v),
  ml: v => resolveResponsive("ml", v),
  mr: v => resolveResponsive("mr", v),
  // Gap
  gap:  v => resolveResponsive("gap", v),
  gapX: v => resolveResponsive("gap-x", v),
  gapY: v => resolveResponsive("gap-y", v),
  spaceX: v => `space-x-${v}`,
  spaceY: v => `space-y-${v}`,
  // Sizing
  w:    v => resolveResponsive("w", v),
  h:    v => resolveResponsive("h", v),
  size: v => resolveResponsive("size", v),
  minW: v => `min-w-${v}`,
  maxW: v => `max-w-${v}`,
  minH: v => `min-h-${v}`,
  maxH: v => `max-h-${v}`,
  // Colors
  bg:     v => `bg-${v}`,
  text:   v => `text-${v}`,
  border: v => `border-${v}`,
  ring:   v => `ring-${v}`,
  fill:   v => `fill-${v}`,
  stroke: v => `stroke-${v}`,
  accent: v => `accent-${v}`,
  caret:  v => `caret-${v}`,
  divide: v => `divide-${v}`,
  // Typography
  font:      v => `font-${v}`,
  fontSize:  v => `text-${v}`,
  leading:   v => `leading-${v}`,
  tracking:  v => `tracking-${v}`,
  align:     v => `text-${v}`,
  truncate:  v => v === true ? "truncate" : "",
  lineClamp: v => `line-clamp-${v}`,
  // Flexbox
  flex:    v => v === true ? "flex" : v === false ? "" : `flex-${v}`,
  flexDir: v => `flex-${v}`,
  items:   v => `items-${v}`,
  justify: v => `justify-${v}`,
  wrap:    v => `flex-${v}`,
  grow:    v => v === true ? "grow" : v === false ? "grow-0" : `grow-${v}`,
  shrink:  v => v === true ? "shrink" : v === false ? "shrink-0" : `shrink-${v}`,
  basis:   v => `basis-${v}`,
  self:    v => `self-${v}`,
  place:   v => `place-${v}`,
  // Grid
  cols:     v => resolveResponsive("grid-cols", v),
  rows:     v => resolveResponsive("grid-rows", v),
  colSpan:  v => `col-span-${v}`,
  rowSpan:  v => `row-span-${v}`,
  colStart: v => `col-start-${v}`,
  colEnd:   v => `col-end-${v}`,
  rowStart: v => `row-start-${v}`,
  rowEnd:   v => `row-end-${v}`,
  // Layout
  display:    v => String(v),
  overflow:   v => `overflow-${v}`,
  overflowX:  v => `overflow-x-${v}`,
  overflowY:  v => `overflow-y-${v}`,
  pos:        v => String(v),
  z:          v => `z-${v}`,
  top:        v => `top-${v}`,
  right:      v => `right-${v}`,
  bottom:     v => `bottom-${v}`,
  left:       v => `left-${v}`,
  inset:      v => `inset-${v}`,
  // Border & Effects
  rounded:      v => `rounded-${v}`,
  roundedT:     v => `rounded-t-${v}`,
  roundedB:     v => `rounded-b-${v}`,
  roundedL:     v => `rounded-l-${v}`,
  roundedR:     v => `rounded-r-${v}`,
  borderStyle:  v => `border-${v}`,
  borderWidth:  v => `border-${v}`,
  outline:      v => `outline-${v}`,
  opacity:      v => `opacity-${v}`,
  shadow:       v => v === true ? "shadow" : `shadow-${v}`,
  blur:         v => v === true ? "blur" : `blur-${v}`,
  brightness:   v => `brightness-${v}`,
  contrast:     v => `contrast-${v}`,
  saturate:     v => `saturate-${v}`,
  grayscale:    v => v === true ? "grayscale" : `grayscale-${v}`,
  invert:       v => v === true ? "invert" : "",
  backdrop:     v => `backdrop-blur-${v}`,
  // Motion
  transition:   v => v === true ? "transition" : `transition-${v}`,
  duration:     v => `duration-${v}`,
  ease:         v => `ease-${v}`,
  delay:        v => `delay-${v}`,
  // Interaction
  cursor:   v => `cursor-${v}`,
  select:   v => `select-${v}`,
  pointer:  v => v === true ? "pointer-events-none" : `pointer-events-${v}`,
  touch:    v => `touch-${v}`,
  // Misc
  aspect:      v => `aspect-${v}`,
  object:      v => `object-${v}`,
  container:   v => v === true ? "container" : "",
  hidden:      v => v === true ? "hidden" : "",
  visible:     v => v === true ? "visible" : "",
  sr:          v => v === true ? "sr-only" : "not-sr-only",
}

function resolveProps(props: Record<string, any>): string {
  const classes: string[] = []
  for (const key in props) {
    const fn = propMap[key]
    if (!fn) continue
    const v = props[key]
    if (v === undefined || v === null || v === false) continue
    const cls = fn(v)
    if (cls) classes.push(cls)
  }
  return classes.join(" ").trim()
}

// ── Test runner ───────────────────────────────────────────────────────────────

let pass = 0, fail = 0
function expect(actual: any, expected: any, label: string): void {
  const ok = actual === expected || String(actual).includes(String(expected))
  if (ok) { pass++ }
  else {
    fail++
    console.error(`  ✗ ${label}\n    Expected: "${expected}"\n    Got:      "${actual}"`)
  }
}
function exactEq(actual: string, expected: string, label: string): void {
  if (actual === expected) { pass++ }
  else {
    fail++
    console.error(`  ✗ ${label}\n    Expected: "${expected}"\n    Got:      "${actual}"`)
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// PADDING TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("\n── Padding ──")
exactEq(resolveProps({ p: 4 }),    "p-4",    "p:4")
exactEq(resolveProps({ px: 6 }),   "px-6",   "px:6")
exactEq(resolveProps({ py: 2 }),   "py-2",   "py:2")
exactEq(resolveProps({ pt: 8 }),   "pt-8",   "pt:8")
exactEq(resolveProps({ pb: 3 }),   "pb-3",   "pb:3")
exactEq(resolveProps({ pl: 1 }),   "pl-1",   "pl:1")
exactEq(resolveProps({ pr: 5 }),   "pr-5",   "pr:5")
exactEq(resolveProps({ p: "0" }),  "p-0",    "p:'0'")
exactEq(resolveProps({ px: "auto" }), "px-auto", "px:auto")
exactEq(resolveProps({ p: { sm: 2, md: 4, lg: 8 } }), "sm:p-2 md:p-4 lg:p-8", "p responsive")
exactEq(resolveProps({ p: { base: 2, lg: 6 } }), "p-2 lg:p-6", "p responsive+base")
console.log(`  7+3 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// MARGIN TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Margin ──")
exactEq(resolveProps({ m: 4 }),        "m-4",    "m:4")
exactEq(resolveProps({ mx: "auto" }),  "mx-auto","mx:auto")
exactEq(resolveProps({ my: 6 }),       "my-6",   "my:6")
exactEq(resolveProps({ mt: 2 }),       "mt-2",   "mt:2")
exactEq(resolveProps({ mb: 8 }),       "mb-8",   "mb:8")
exactEq(resolveProps({ ml: 0 }),       "ml-0",   "ml:0")
exactEq(resolveProps({ mr: 4 }),       "mr-4",   "mr:4")
exactEq(resolveProps({ m: { sm: 0, lg: 4 } }), "sm:m-0 lg:m-4", "m responsive")
console.log(`  8 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// GAP & SPACING TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Gap & Spacing ──")
exactEq(resolveProps({ gap: 4 }),           "gap-4",       "gap:4")
exactEq(resolveProps({ gapX: 2 }),          "gap-x-2",     "gapX:2")
exactEq(resolveProps({ gapY: 6 }),          "gap-y-6",     "gapY:6")
exactEq(resolveProps({ spaceX: 4 }),        "space-x-4",   "spaceX:4")
exactEq(resolveProps({ spaceY: 2 }),        "space-y-2",   "spaceY:2")
exactEq(resolveProps({ gap: { sm: 2, lg: 6 } }), "sm:gap-2 lg:gap-6", "gap responsive")
console.log(`  6 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// SIZING TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Sizing ──")
exactEq(resolveProps({ w: "full" }),   "w-full",   "w:full")
exactEq(resolveProps({ w: 64 }),       "w-64",     "w:64")
exactEq(resolveProps({ h: 10 }),       "h-10",     "h:10")
exactEq(resolveProps({ h: "screen" }), "h-screen", "h:screen")
exactEq(resolveProps({ size: 8 }),     "size-8",   "size:8")
exactEq(resolveProps({ minW: 0 }),     "min-w-0",  "minW:0")
exactEq(resolveProps({ maxW: "xl" }),  "max-w-xl", "maxW:xl")
exactEq(resolveProps({ minH: "screen" }), "min-h-screen", "minH:screen")
exactEq(resolveProps({ maxH: 96 }),    "max-h-96", "maxH:96")
exactEq(resolveProps({ w: { base: "full", md: "1/2", lg: "1/3" } }),
  "w-full md:w-1/2 lg:w-1/3", "w responsive fractions")
console.log(`  10 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// COLOR TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Colors ──")
exactEq(resolveProps({ bg: "zinc-900" }),     "bg-zinc-900",     "bg")
exactEq(resolveProps({ bg: "white" }),        "bg-white",        "bg:white")
exactEq(resolveProps({ text: "zinc-50" }),    "text-zinc-50",    "text")
exactEq(resolveProps({ text: "white" }),      "text-white",      "text:white")
exactEq(resolveProps({ border: "zinc-700" }), "border-zinc-700", "border")
exactEq(resolveProps({ ring: "blue-500" }),   "ring-blue-500",   "ring")
exactEq(resolveProps({ fill: "current" }),    "fill-current",    "fill")
exactEq(resolveProps({ stroke: "blue-600" }), "stroke-blue-600", "stroke")
exactEq(resolveProps({ accent: "blue-500" }), "accent-blue-500", "accent")
exactEq(resolveProps({ caret: "blue-500" }),  "caret-blue-500",  "caret")
exactEq(resolveProps({ divide: "zinc-800" }), "divide-zinc-800", "divide")
console.log(`  11 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// TYPOGRAPHY TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Typography ──")
exactEq(resolveProps({ font: "bold" }),       "font-bold",       "font:bold")
exactEq(resolveProps({ font: "sans" }),       "font-sans",       "font:sans")
exactEq(resolveProps({ fontSize: "xl" }),     "text-xl",         "fontSize:xl")
exactEq(resolveProps({ fontSize: "2xl" }),    "text-2xl",        "fontSize:2xl")
exactEq(resolveProps({ leading: "relaxed" }), "leading-relaxed", "leading")
exactEq(resolveProps({ tracking: "tight" }),  "tracking-tight",  "tracking")
exactEq(resolveProps({ align: "center" }),    "text-center",     "align:center")
exactEq(resolveProps({ truncate: true }),     "truncate",        "truncate:true")
exactEq(resolveProps({ truncate: false }),    "",                "truncate:false → empty")
exactEq(resolveProps({ lineClamp: 3 }),       "line-clamp-3",    "lineClamp:3")
console.log(`  10 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// FLEXBOX TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Flexbox ──")
exactEq(resolveProps({ flex: true }),        "flex",          "flex:true")
exactEq(resolveProps({ flex: false }),       "",              "flex:false → empty")
exactEq(resolveProps({ flex: "1" }),         "flex-1",        "flex:1")
exactEq(resolveProps({ flex: "col" }),       "flex-col",      "flex:col (via flexDir)")
exactEq(resolveProps({ flexDir: "col" }),    "flex-col",      "flexDir:col")
exactEq(resolveProps({ flexDir: "row" }),    "flex-row",      "flexDir:row")
exactEq(resolveProps({ items: "center" }),   "items-center",  "items:center")
exactEq(resolveProps({ items: "start" }),    "items-start",   "items:start")
exactEq(resolveProps({ justify: "between" }),"justify-between","justify:between")
exactEq(resolveProps({ justify: "center" }), "justify-center","justify:center")
exactEq(resolveProps({ wrap: "wrap" }),      "flex-wrap",     "wrap:wrap")
exactEq(resolveProps({ grow: true }),        "grow",          "grow:true")
exactEq(resolveProps({ grow: false }),       "grow-0",        "grow:false")
exactEq(resolveProps({ shrink: true }),      "shrink",        "shrink:true")
exactEq(resolveProps({ shrink: false }),     "shrink-0",      "shrink:false")
exactEq(resolveProps({ basis: "1/2" }),      "basis-1/2",     "basis:1/2")
exactEq(resolveProps({ self: "center" }),    "self-center",   "self:center")
console.log(`  17 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// GRID TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Grid ──")
exactEq(resolveProps({ cols: 3 }),          "grid-cols-3",   "cols:3")
exactEq(resolveProps({ cols: "none" }),     "grid-cols-none","cols:none")
exactEq(resolveProps({ rows: 2 }),          "grid-rows-2",   "rows:2")
exactEq(resolveProps({ colSpan: 2 }),       "col-span-2",    "colSpan:2")
exactEq(resolveProps({ rowSpan: 3 }),       "row-span-3",    "rowSpan:3")
exactEq(resolveProps({ colStart: 1 }),      "col-start-1",   "colStart:1")
exactEq(resolveProps({ colEnd: 3 }),        "col-end-3",     "colEnd:3")
exactEq(resolveProps({ rowStart: 2 }),      "row-start-2",   "rowStart:2")
exactEq(resolveProps({ rowEnd: 4 }),        "row-end-4",     "rowEnd:4")
exactEq(resolveProps({ cols: { base: 1, sm: 2, lg: 3 } }),
  "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", "cols responsive")
console.log(`  10 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Layout ──")
exactEq(resolveProps({ display: "grid" }),      "grid",         "display:grid")
exactEq(resolveProps({ display: "flex" }),      "flex",         "display:flex")
exactEq(resolveProps({ overflow: "hidden" }),   "overflow-hidden","overflow:hidden")
exactEq(resolveProps({ overflowX: "auto" }),    "overflow-x-auto","overflowX:auto")
exactEq(resolveProps({ overflowY: "scroll" }),  "overflow-y-scroll","overflowY:scroll")
exactEq(resolveProps({ pos: "relative" }),      "relative",     "pos:relative")
exactEq(resolveProps({ pos: "absolute" }),      "absolute",     "pos:absolute")
exactEq(resolveProps({ pos: "fixed" }),         "fixed",        "pos:fixed")
exactEq(resolveProps({ z: 10 }),                "z-10",         "z:10")
exactEq(resolveProps({ z: 50 }),                "z-50",         "z:50")
exactEq(resolveProps({ top: 0 }),               "top-0",        "top:0")
exactEq(resolveProps({ right: 4 }),             "right-4",      "right:4")
exactEq(resolveProps({ bottom: 0 }),            "bottom-0",     "bottom:0")
exactEq(resolveProps({ left: 6 }),              "left-6",       "left:6")
exactEq(resolveProps({ inset: 0 }),             "inset-0",      "inset:0")
exactEq(resolveProps({ hidden: true }),         "hidden",       "hidden:true")
exactEq(resolveProps({ hidden: false }),        "",             "hidden:false → empty")
exactEq(resolveProps({ visible: true }),        "visible",      "visible:true")
console.log(`  18 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// BORDER & EFFECTS TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Border & Effects ──")
exactEq(resolveProps({ rounded: "xl" }),     "rounded-xl",   "rounded:xl")
exactEq(resolveProps({ rounded: "full" }),   "rounded-full", "rounded:full")
exactEq(resolveProps({ roundedT: "lg" }),    "rounded-t-lg", "roundedT:lg")
exactEq(resolveProps({ roundedB: "md" }),    "rounded-b-md", "roundedB:md")
exactEq(resolveProps({ roundedL: "none" }),  "rounded-l-none","roundedL:none")
exactEq(resolveProps({ roundedR: "2xl" }),   "rounded-r-2xl","roundedR:2xl")
exactEq(resolveProps({ opacity: 50 }),       "opacity-50",   "opacity:50")
exactEq(resolveProps({ opacity: 100 }),      "opacity-100",  "opacity:100")
exactEq(resolveProps({ shadow: true }),      "shadow",       "shadow:true")
exactEq(resolveProps({ shadow: "lg" }),      "shadow-lg",    "shadow:lg")
exactEq(resolveProps({ shadow: "xl" }),      "shadow-xl",    "shadow:xl")
exactEq(resolveProps({ blur: true }),        "blur",         "blur:true")
exactEq(resolveProps({ blur: "md" }),        "blur-md",      "blur:md")
exactEq(resolveProps({ brightness: 110 }),   "brightness-110","brightness:110")
exactEq(resolveProps({ contrast: 125 }),     "contrast-125", "contrast:125")
exactEq(resolveProps({ grayscale: true }),   "grayscale",    "grayscale:true")
exactEq(resolveProps({ invert: true }),      "invert",       "invert:true")
console.log(`  17 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// MOTION TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Motion ──")
exactEq(resolveProps({ transition: true }),     "transition",      "transition:true")
exactEq(resolveProps({ transition: "colors" }), "transition-colors","transition:colors")
exactEq(resolveProps({ transition: "all" }),    "transition-all",  "transition:all")
exactEq(resolveProps({ duration: 200 }),        "duration-200",    "duration:200")
exactEq(resolveProps({ duration: 300 }),        "duration-300",    "duration:300")
exactEq(resolveProps({ ease: "in-out" }),       "ease-in-out",     "ease:in-out")
exactEq(resolveProps({ ease: "linear" }),       "ease-linear",     "ease:linear")
exactEq(resolveProps({ delay: 150 }),           "delay-150",       "delay:150")
console.log(`  8 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// INTERACTION TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Interaction ──")
exactEq(resolveProps({ cursor: "pointer" }),    "cursor-pointer",     "cursor:pointer")
exactEq(resolveProps({ cursor: "not-allowed" }),"cursor-not-allowed","cursor:not-allowed")
exactEq(resolveProps({ select: "none" }),       "select-none",        "select:none")
exactEq(resolveProps({ select: "all" }),        "select-all",         "select:all")
exactEq(resolveProps({ pointer: true }),        "pointer-events-none","pointer:true")
exactEq(resolveProps({ pointer: "auto" }),      "pointer-events-auto","pointer:auto")
exactEq(resolveProps({ touch: "manipulation" }),"touch-manipulation", "touch:manipulation")
exactEq(resolveProps({ aspect: "video" }),      "aspect-video",       "aspect:video")
exactEq(resolveProps({ aspect: "square" }),     "aspect-square",      "aspect:square")
exactEq(resolveProps({ object: "cover" }),      "object-cover",       "object:cover")
exactEq(resolveProps({ sr: true }),             "sr-only",            "sr:true")
exactEq(resolveProps({ sr: false }),            "not-sr-only",        "sr:false")
console.log(`  12 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// MULTI-PROP COMBINATION TESTS
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Combinations ──")
const combo1 = resolveProps({ p: 4, bg: "zinc-900", rounded: "xl" })
expect(combo1, "p-4", "combo: has p-4")
expect(combo1, "bg-zinc-900", "combo: has bg-zinc-900")
expect(combo1, "rounded-xl", "combo: has rounded-xl")

const combo2 = resolveProps({ flex: true, items: "center", justify: "between", gap: 4 })
expect(combo2, "flex", "combo flex: has flex")
expect(combo2, "items-center", "combo flex: has items-center")
expect(combo2, "justify-between", "combo flex: has justify-between")
expect(combo2, "gap-4", "combo flex: has gap-4")

// Undefined/null/false are skipped
const combo3 = resolveProps({ p: undefined, bg: null, rounded: false, text: "zinc-50" })
exactEq(combo3, "text-zinc-50", "falsy props all skipped")

// Unknown props are skipped
const combo4 = resolveProps({ foobar: "baz", customProp: true, text: "white" })
exactEq(combo4, "text-white", "unknown props skipped")
console.log(`  11 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// RESPONSIVE OBJECT EDGE CASES
// ─────────────────────────────────────────────────────────────────────────────
console.log("── Responsive Edge Cases ──")
// Only 2xl
exactEq(resolveResponsive("p", { "2xl": 16 }), "2xl:p-16", "only 2xl")
// All screens
const allScreens = resolveResponsive("p", { base:2, sm:3, md:4, lg:6, xl:8, "2xl":12 })
expect(allScreens, "p-2", "all screens: base")
expect(allScreens, "sm:p-3", "all screens: sm")
expect(allScreens, "2xl:p-12", "all screens: 2xl")
// String values in responsive
exactEq(resolveResponsive("w", { base: "full", md: "1/2" }), "w-full md:w-1/2", "responsive string values")
// Nested grid cols
exactEq(resolveResponsive("grid-cols", { base:1, lg:3 }), "grid-cols-1 lg:grid-cols-3", "responsive grid-cols")
console.log(`  7 tests`)

// ─────────────────────────────────────────────────────────────────────────────
// SUMMARY
// ─────────────────────────────────────────────────────────────────────────────
const total = pass + fail
console.log(`\n${"─".repeat(50)}`)
console.log(`Prop Engine Unit Tests: ${pass}/${total} passed`)
if (fail > 0) {
  console.error(`\n❌ ${fail} test(s) FAILED`)
  process.exit(1)
} else {
  console.log(`✅ All ${total} tests PASSED`)
}
