/**
 * tailwind-styled-v4 — Tailwind v4 Plugin Helpers
 *
 * Tailwind v4 mengubah cara plugin bekerja (CSS-first, bukan JS config).
 * File ini menyediakan tw prop equivalents untuk plugin populer:
 *   - @tailwindcss/typography
 *   - @tailwindcss/forms
 *   - @tailwindcss/aspect-ratio
 *   - @tailwindcss/container-queries
 *
 * Usage:
 *   import { loadTypographyPlugin, loadFormsPlugin } from "tailwind-styled-v4"
 *   loadTypographyPlugin()
 *   loadFormsPlugin()
 *
 * Lalu pakai props:
 *   <div prose="lg" />           → prose prose-lg
 *   <input formInput="text" />   → form-input (dari @tailwindcss/forms)
 *   <div aspect="video" />       → aspect-video (built-in v4)
 *   <div cq="sm" />              → @sm (container query)
 */

import { registerPlugin } from "./registerPlugin"

// ─────────────────────────────────────────────────────────────────────────────
// @tailwindcss/typography
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load typography plugin props.
 * Requires @tailwindcss/typography installed.
 *
 * @example
 * loadTypographyPlugin()
 *
 * <article prose>...</article>
 * // → class="prose"
 *
 * <article prose="lg" proseDark>...</article>
 * // → class="prose prose-lg dark:prose-invert"
 *
 * <article prose="xl" proseColor="slate">...</article>
 * // → class="prose prose-xl prose-slate"
 */
export function loadTypographyPlugin(): void {
  registerPlugin({
    name: "typography",
    props: {
      // prose="lg" | prose={true} | prose="sm"|"base"|"lg"|"xl"|"2xl"
      prose: (v: any) => {
        if (v === true || v === "base" || v === "")  return "prose"
        if (typeof v === "string") return `prose prose-${v}`
        return "prose"
      },

      // Prose color: proseColor="slate" → prose-slate
      proseColor: (v: any) => `prose-${v}`,

      // Dark mode invert: proseDark={true} → dark:prose-invert
      proseDark: (v: any) => v === true ? "dark:prose-invert" : "",

      // Max width override: proseMaxW={false} → max-w-none
      proseMaxW: (v: any) => v === false ? "max-w-none" : "",

      // Lead size: proseLead="relaxed" → prose-lead:leading-relaxed (custom)
      proseLeading: (v: any) => `leading-${v}`,
    }
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// @tailwindcss/forms
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load forms plugin props.
 * Requires @tailwindcss/forms installed.
 *
 * @example
 * loadFormsPlugin()
 *
 * <input formInput />           → form-input
 * <select formSelect />          → form-select
 * <textarea formTextarea />      → form-textarea
 * <input type="checkbox" formCheckbox /> → form-checkbox
 * <input type="radio" formRadio /> → form-radio
 * <input formInput="text" />     → form-input (explicit)
 */
export function loadFormsPlugin(): void {
  registerPlugin({
    name: "forms",
    props: {
      formInput:    (v: any) => v ? "form-input" : "",
      formSelect:   (v: any) => v ? "form-select" : "",
      formTextarea: (v: any) => v ? "form-textarea" : "",
      formCheckbox: (v: any) => v ? "form-checkbox" : "",
      formRadio:    (v: any) => v ? "form-radio" : "",
      formRange:    (v: any) => v ? "form-range" : "",
      // Alias
      form: (v: any) => {
        const map: Record<string, string> = {
          input: "form-input", select: "form-select",
          textarea: "form-textarea", checkbox: "form-checkbox",
          radio: "form-radio", range: "form-range",
        }
        return map[v] ?? `form-${v}`
      },
    }
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Aspect Ratio (built-in Tailwind v4)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load aspect-ratio convenience props.
 * aspect-ratio is built into Tailwind v4 (no plugin needed).
 *
 * @example
 * loadAspectPlugin()
 *
 * <div aspectRatio="video" />    → aspect-video
 * <div aspectRatio="square" />   → aspect-square
 * <div aspectRatio="4/3" />      → aspect-[4/3]
 * <div aspectRatio={16/9} />     → aspect-video  (auto-detect)
 */
export function loadAspectPlugin(): void {
  registerPlugin({
    name: "aspect",
    props: {
      aspectRatio: (v: any) => {
        const PRESETS: Record<string, string> = {
          video:  "aspect-video",    // 16/9
          square: "aspect-square",   // 1/1
          auto:   "aspect-auto",
          "4/3":  "aspect-[4/3]",
          "3/2":  "aspect-[3/2]",
          "1/1":  "aspect-square",
        }
        if (typeof v === "number") {
          // Auto-detect common ratios
          if (Math.abs(v - 16/9) < 0.01) return "aspect-video"
          if (Math.abs(v - 1)    < 0.01) return "aspect-square"
          return `aspect-[${v}]`
        }
        return PRESETS[v] ?? `aspect-${v}`
      },
    }
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Container Queries (@tailwindcss/container-queries / Tailwind v4 built-in)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load container query props.
 * Built into Tailwind v4.
 *
 * @example
 * loadContainerQueryPlugin()
 *
 * <div container>...</div>      → @container
 * <div cq="sm">...</div>        → @sm:... (mark as container query target)
 * <div containerName="main">   → @container/main
 */
export function loadContainerQueryPlugin(): void {
  registerPlugin({
    name: "container-queries",
    props: {
      container:     (v: any) => v === true ? "@container" : `@container/${v}`,
      containerName: (v: any) => `@container/${v}`,
      cq:            (v: any) => v ? `@${v}:block` : "",
    }
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Enhanced Animations (Tailwind v4 built-in)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load enhanced animation props for Tailwind v4.
 *
 * @example
 * loadAnimationPlugin()
 *
 * <div enterAnim="fade-up" />    → animate-in fade-in slide-in-from-bottom-4
 * <div exitAnim="fade-down" />   → animate-out fade-out slide-out-to-bottom-4
 * <div animDuration={300} />     → duration-300
 */
export function loadAnimationPlugin(): void {
  registerPlugin({
    name: "animations-v4",
    props: {
      // Enter animations (Tailwind v4 animate-in API)
      enterAnim: (v: any) => {
        const map: Record<string, string> = {
          "fade":        "animate-in fade-in",
          "fade-up":     "animate-in fade-in slide-in-from-bottom-4",
          "fade-down":   "animate-in fade-in slide-in-from-top-4",
          "fade-left":   "animate-in fade-in slide-in-from-right-4",
          "fade-right":  "animate-in fade-in slide-in-from-left-4",
          "zoom":        "animate-in zoom-in-95",
          "slide-up":    "animate-in slide-in-from-bottom-4",
          "slide-down":  "animate-in slide-in-from-top-4",
          "spin-in":     "animate-in spin-in-180",
        }
        return map[v] ?? `animate-in ${v}`
      },

      // Exit animations
      exitAnim: (v: any) => {
        const map: Record<string, string> = {
          "fade":       "animate-out fade-out",
          "fade-up":    "animate-out fade-out slide-out-to-top-4",
          "fade-down":  "animate-out fade-out slide-out-to-bottom-4",
          "zoom":       "animate-out zoom-out-95",
          "slide-up":   "animate-out slide-out-to-top-4",
          "slide-down": "animate-out slide-out-to-bottom-4",
        }
        return map[v] ?? `animate-out ${v}`
      },

      // Animation fill mode
      animFill:     (v: any) => `fill-mode-${v}`,
      animDuration: (v: any) => `duration-${v}`,
      animDelay:    (v: any) => `delay-${v}`,
      animRepeat:   (v: any) => v === "infinite" ? "repeat-infinite" : `repeat-${v}`,
      animDirection:(v: any) => `direction-${v}`,
    }
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Interactivity (hover, focus, active state utilities)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load interactivity plugin.
 * Shorthand props untuk common hover/focus/active patterns.
 *
 * @example
 * loadInteractivityPlugin()
 *
 * <div hoverBg="zinc-800" />     → hover:bg-zinc-800
 * <div focusRing="blue-500" />   → focus-visible:ring-2 focus-visible:ring-blue-500
 * <div activeScale />            → active:scale-95
 */
export function loadInteractivityPlugin(): void {
  registerPlugin({
    name: "interactivity",
    props: {
      hoverBg:     (v: any) => `hover:bg-${v}`,
      hoverText:   (v: any) => `hover:text-${v}`,
      hoverBorder: (v: any) => `hover:border-${v}`,
      hoverShadow: (v: any) => `hover:shadow-${v}`,
      hoverOpacity:(v: any) => `hover:opacity-${v}`,
      hoverScale:  (v: any) => v === true ? "hover:scale-105" : `hover:scale-${v}`,

      focusRing: (v: any) => v === true
        ? "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        : `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-${v} focus-visible:ring-offset-2`,
      focusBg:   (v: any) => `focus:bg-${v}`,

      activeScale:  (v: any) => v === true ? "active:scale-95" : `active:scale-${v}`,
      activeBg:     (v: any) => `active:bg-${v}`,
      activeOpacity:(v: any) => `active:opacity-${v}`,

      groupHoverBg:   (v: any) => `group-hover:bg-${v}`,
      groupHoverText: (v: any) => `group-hover:text-${v}`,
      groupHoverScale:(v: any) => `group-hover:scale-${v}`,
      peerCheckedBg:  (v: any) => `peer-checked:bg-${v}`,
    }
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Load all v4-compatible plugins at once
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Load all Tailwind v4 plugin helpers at once.
 *
 * @example
 * import { loadAllV4Plugins } from "tailwind-styled-v4"
 * loadAllV4Plugins()
 */
export function loadAllV4Plugins(): void {
  loadTypographyPlugin()
  loadFormsPlugin()
  loadAspectPlugin()
  loadContainerQueryPlugin()
  loadAnimationPlugin()
  loadInteractivityPlugin()
}
