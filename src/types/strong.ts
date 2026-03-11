/**
 * tailwind-styled-v4 — Strong TypeScript Types
 *
 * Typings yang memberikan full autocomplete untuk:
 * 1. Variant values  → autocomplete "primary" | "ghost" | "danger"
 * 2. Responsive props → { base?, sm?, md?, lg?, xl?, "2xl"? }
 * 3. Component props  → union type dari semua tw props
 * 4. Theme tokens     → autocomplete token names
 *
 * Semua di-infer dari config object, bukan pakai 'any'.
 */

import type { JSX } from "react"
import type { TailwindClass } from "./tailwind.generated"

// ─────────────────────────────────────────────────────────────────────────────
// Responsive value type
// ─────────────────────────────────────────────────────────────────────────────

export type Breakpoint = "base" | "sm" | "md" | "lg" | "xl" | "2xl"

/** Scalar or responsive object */
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>

// ─────────────────────────────────────────────────────────────────────────────
// Tailwind prop shorthands (all responsive-capable)
// ─────────────────────────────────────────────────────────────────────────────

/** Spacing scale values */
export type SpacingValue =
  | "px" | "0" | "0.5" | "1" | "1.5" | "2" | "2.5" | "3" | "3.5" | "4"
  | "5" | "6" | "7" | "8" | "9" | "10" | "11" | "12" | "14" | "16" | "20"
  | "24" | "28" | "32" | "36" | "40" | "44" | "48" | "52" | "56" | "60"
  | "64" | "72" | "80" | "96" | "auto"
  | number

/** Tailwind color value (e.g. "zinc-900", "blue-500", "white") */
export type ColorValue =
  | `${ColorName}-${ColorShade}`
  | "white" | "black" | "transparent" | "current" | "inherit"

export type ColorName =
  | "slate" | "gray" | "zinc" | "neutral" | "stone"
  | "red" | "orange" | "amber" | "yellow" | "lime" | "green"
  | "emerald" | "teal" | "cyan" | "sky" | "blue" | "indigo"
  | "violet" | "purple" | "fuchsia" | "pink" | "rose"

export type ColorShade = "50" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900" | "950"

/** Border radius scale */
export type RadiusValue = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full" | string

/** Shadow scale */
export type ShadowValue = boolean | "sm" | "md" | "lg" | "xl" | "2xl" | "inner" | "none"

/** Display values */
export type DisplayValue =
  | "block" | "inline-block" | "inline" | "flex" | "inline-flex"
  | "grid" | "inline-grid" | "table" | "hidden" | "contents" | "flow-root"

/** Position values */
export type PositionValue = "static" | "relative" | "absolute" | "fixed" | "sticky"

/** Overflow values */
export type OverflowValue = "auto" | "hidden" | "visible" | "scroll" | "clip"

/** Font size */
export type FontSizeValue = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "8xl" | "9xl"

/** Font weight */
export type FontWeightValue = "thin" | "extralight" | "light" | "normal" | "medium" | "semibold" | "bold" | "extrabold" | "black"

/** Line height */
export type LeadingValue = "none" | "tight" | "snug" | "normal" | "relaxed" | "loose" | number

/** Letter spacing */
export type TrackingValue = "tighter" | "tight" | "normal" | "wide" | "wider" | "widest"

/** Text align */
export type TextAlignValue = "left" | "center" | "right" | "justify" | "start" | "end"

/** Flex direction */
export type FlexDirValue = "row" | "col" | "row-reverse" | "col-reverse"

/** Justify content */
export type JustifyValue = "start" | "center" | "end" | "between" | "around" | "evenly" | "stretch"

/** Align items */
export type ItemsValue = "start" | "center" | "end" | "baseline" | "stretch"

/** Self align */
export type SelfValue = "auto" | "start" | "center" | "end" | "stretch" | "baseline"

/** Grid cols/rows scale */
export type GridColsValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "none" | "subgrid"

/** Z-index */
export type ZIndexValue = 0 | 10 | 20 | 30 | 40 | 50 | "auto"

/** Cursor values */
export type CursorValue =
  | "auto" | "default" | "pointer" | "wait" | "text" | "move"
  | "not-allowed" | "grab" | "grabbing" | "crosshair" | "zoom-in" | "zoom-out" | "none"

/** Transition property */
export type TransitionValue = boolean | "all" | "colors" | "opacity" | "shadow" | "transform" | "none"

// ─────────────────────────────────────────────────────────────────────────────
// Full TW props interface (used by createComponent)
// ─────────────────────────────────────────────────────────────────────────────

export interface TwProps {
  // Padding
  p?:  Responsive<SpacingValue>
  px?: Responsive<SpacingValue>
  py?: Responsive<SpacingValue>
  pt?: Responsive<SpacingValue>
  pb?: Responsive<SpacingValue>
  pl?: Responsive<SpacingValue>
  pr?: Responsive<SpacingValue>

  // Margin
  m?:  Responsive<SpacingValue>
  mx?: Responsive<SpacingValue>
  my?: Responsive<SpacingValue>
  mt?: Responsive<SpacingValue>
  mb?: Responsive<SpacingValue>
  ml?: Responsive<SpacingValue>
  mr?: Responsive<SpacingValue>

  // Gap
  gap?:    Responsive<SpacingValue>
  gapX?:   Responsive<SpacingValue>
  gapY?:   Responsive<SpacingValue>
  spaceX?: SpacingValue
  spaceY?: SpacingValue

  // Sizing
  w?:    Responsive<SpacingValue | "full" | "screen" | "min" | "max" | "fit" | `${number}/${number}`>
  h?:    Responsive<SpacingValue | "full" | "screen" | "min" | "max" | "fit">
  size?: Responsive<SpacingValue>
  minW?: SpacingValue | "full" | "min" | "max" | "fit" | "0"
  maxW?: SpacingValue | "none" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "full" | "screen" | "prose"
  minH?: SpacingValue | "full" | "screen"
  maxH?: SpacingValue | "full" | "screen" | "none"

  // Colors
  bg?:     ColorValue | string
  text?:   ColorValue | FontSizeValue | string
  border?: ColorValue | string
  ring?:   ColorValue | string
  fill?:   ColorValue | string
  stroke?: ColorValue | string
  accent?: ColorValue | string
  caret?:  ColorValue | string
  divide?: ColorValue | string

  // Typography
  font?:      FontWeightValue | FontSizeValue | "sans" | "serif" | "mono" | string
  fontSize?:  FontSizeValue
  leading?:   LeadingValue
  tracking?:  TrackingValue
  align?:     TextAlignValue
  truncate?:  boolean
  lineClamp?: 1 | 2 | 3 | 4 | 5 | 6 | "none"

  // Flexbox
  flex?:    boolean | "1" | "auto" | "initial" | "none" | string
  flexDir?: FlexDirValue
  items?:   ItemsValue
  justify?: JustifyValue
  wrap?:    "wrap" | "nowrap" | "wrap-reverse"
  grow?:    boolean
  shrink?:  boolean
  basis?:   SpacingValue | `${number}/${number}` | "full" | "auto"
  self?:    SelfValue
  place?:   string

  // Grid
  cols?:     Responsive<GridColsValue>
  rows?:     Responsive<GridColsValue>
  colSpan?:  1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "full"
  rowSpan?:  1 | 2 | 3 | 4 | 5 | 6 | "full"
  colStart?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | "auto"
  colEnd?:   1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | "auto"
  rowStart?: 1 | 2 | 3 | 4 | 5 | 6 | 7 | "auto"
  rowEnd?:   1 | 2 | 3 | 4 | 5 | 6 | 7 | "auto"

  // Layout
  display?:   DisplayValue
  overflow?:  OverflowValue
  overflowX?: OverflowValue
  overflowY?: OverflowValue
  pos?:       PositionValue
  z?:         ZIndexValue
  top?:       SpacingValue | "full"
  right?:     SpacingValue | "full"
  bottom?:    SpacingValue | "full"
  left?:      SpacingValue | "full"
  inset?:     SpacingValue | "full"

  // Border & Radius
  rounded?:      RadiusValue
  roundedT?:     RadiusValue
  roundedB?:     RadiusValue
  roundedL?:     RadiusValue
  roundedR?:     RadiusValue
  borderWidth?:  "0" | "2" | "4" | "8" | string
  borderStyle?:  "solid" | "dashed" | "dotted" | "double" | "none" | "hidden"
  outline?:      "none" | "dashed" | "dotted" | "double" | "hidden" | string

  // Effects
  opacity?:    0 | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 | 55 | 60 | 65 | 70 | 75 | 80 | 85 | 90 | 95 | 100
  shadow?:     ShadowValue
  blur?:       boolean | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "none"
  brightness?: 0 | 50 | 75 | 90 | 95 | 100 | 105 | 110 | 125 | 150 | 200
  contrast?:   0 | 50 | 75 | 100 | 125 | 150 | 200
  saturate?:   0 | 50 | 100 | 150 | 200
  grayscale?:  boolean
  invert?:     boolean
  backdrop?:   "blur" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | string

  // Motion
  transition?:  TransitionValue
  duration?:    75 | 100 | 150 | 200 | 300 | 500 | 700 | 1000 | number
  ease?:        "linear" | "in" | "out" | "in-out"
  delay?:       75 | 100 | 150 | 200 | 300 | 500 | 700 | 1000 | number

  // Interaction
  cursor?:   CursorValue
  select?:   "none" | "text" | "all" | "auto"
  pointer?:  boolean | "auto" | "none"
  touch?:    "auto" | "none" | "pan-x" | "pan-y" | "manipulation"

  // Misc
  aspect?:     "auto" | "square" | "video" | string
  object?:     "contain" | "cover" | "fill" | "none" | "scale-down"
  container?:  boolean
  hidden?:     boolean
  visible?:    boolean
  sr?:         boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant inference types
// ─────────────────────────────────────────────────────────────────────────────

/** Infer variant prop types from config object */
export type InferVariantProps<
  V extends Record<string, Record<string, string>>
> = {
  [K in keyof V]?: keyof V[K]
}

/** Full component props = tw shorthand props + variant props + HTML attrs */
export type ComponentProps<
  Tag extends keyof JSX.IntrinsicElements,
  V extends Record<string, Record<string, string>> = Record<never, never>
> =
  TwProps &
  InferVariantProps<V> &
  Omit<JSX.IntrinsicElements[Tag], keyof TwProps | keyof InferVariantProps<V>>

// ─────────────────────────────────────────────────────────────────────────────
// Config object type with strict autocomplete
// ─────────────────────────────────────────────────────────────────────────────

export interface ComponentConfigStrict<
  V extends Record<string, Record<string, string>> = Record<never, never>
> {
  /** Base classes always applied */
  base?: TailwindClass | string | (TailwindClass | string)[]

  /** Variant definitions */
  variants?: V

  /** Classes applied when multiple variant conditions match */
  compoundVariants?: Array<
    { [K in keyof V]?: keyof V[K] } & {
      class?: string
      className?: string
    }
  >

  /** Default variant values (applied when prop is omitted) */
  defaultVariants?: { [K in keyof V]?: keyof V[K] }
}

// ─────────────────────────────────────────────────────────────────────────────
// cv() return type
// ─────────────────────────────────────────────────────────────────────────────

export type CvFn<
  V extends Record<string, Record<string, string>>
> = (props?: InferVariantProps<V> & { className?: string }) => string

// ─────────────────────────────────────────────────────────────────────────────
// withTw() HOC types
// ─────────────────────────────────────────────────────────────────────────────

export type WithTwProps<P> = P & TwProps

// ─────────────────────────────────────────────────────────────────────────────
// Re-exports for convenience
// ─────────────────────────────────────────────────────────────────────────────

export type { TailwindClass }
