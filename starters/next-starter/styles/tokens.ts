/**
 * styles/tokens.ts — Design Token System
 *
 * Satu tempat untuk mendefinisikan semua semantic tokens.
 * Tokens ini resolve ke Tailwind class names via tailwind-styled-v4.
 *
 * Panggil setupTokens() sekali di root layout.
 */

import { setTheme, loadBuiltinPlugins } from "tailwind-styled-v4"
import type { FullTheme } from "tailwind-styled-v4"

// ─────────────────────────────────────────────────────────────────────────────
// Token Definitions
// ─────────────────────────────────────────────────────────────────────────────

const tokens: Partial<FullTheme> = {
  colors: {
    // Brand palette
    brand:          "blue-600",
    "brand-hover":  "blue-700",
    "brand-muted":  "blue-800",
    "brand-subtle": "blue-950",
    "brand-light":  "blue-400",

    // Surface (backgrounds)
    surface:          "zinc-900",
    "surface-raised": "zinc-800",
    "surface-overlay":"zinc-950",

    // Text
    foreground:        "zinc-50",
    "foreground-muted":"zinc-400",
    "foreground-subtle":"zinc-600",

    // Border
    "border-default": "zinc-800",
    "border-strong":  "zinc-700",
    "border-subtle":  "zinc-900",

    // Status
    success:   "green-600",
    warning:   "amber-500",
    error:     "red-600",
    info:      "blue-500",

    // Destructive
    destructive:       "red-600",
    "destructive-hover":"red-700",
  },

  radius: {
    none:   "none",
    sm:     "sm",
    md:     "md",
    lg:     "lg",
    card:   "2xl",
    button: "lg",
    pill:   "full",
    input:  "md",
    badge:  "full",
  },

  spacing: {
    xs:      "2",
    sm:      "4",
    md:      "6",
    lg:      "8",
    xl:      "12",
    "2xl":   "16",
    section: "24",
    page:    "32",
  },
}

// ─────────────────────────────────────────────────────────────────────────────
// Setup function (panggil sekali di app entry)
// ─────────────────────────────────────────────────────────────────────────────

let initialized = false

export function setupTokens(): void {
  if (initialized) return
  initialized = true
  setTheme(tokens)
}

// ─────────────────────────────────────────────────────────────────────────────
// Exports
// ─────────────────────────────────────────────────────────────────────────────

export { tokens }

/** Quick access untuk Tailwind arbitrary values yang sering dipakai */
export const tw = {
  color: {
    brand:    "var(--color-brand)",
    surface:  "var(--color-surface)",
  },
  radius: {
    card:   "1rem",
    button: "0.5rem",
  },
} as const
