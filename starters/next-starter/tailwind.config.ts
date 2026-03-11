import type { Config } from "tailwindcss"

// Auto-generated oleh: npm run build:safelist
let safelist: string[] = []
try {
  const data = require("./tailwind.safelist.json")
  safelist = data.safelist ?? []
} catch { /* belum ada, aman */ }

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./styles/**/*.{ts,tsx}",
  ],
  safelist,
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        // Brand tokens (sesuaikan dengan setTheme di styles/tokens.ts)
        brand: {
          DEFAULT:  "#2563eb",  // blue-600
          hover:    "#1d4ed8",  // blue-700
          muted:    "#1e40af",  // blue-800
          subtle:   "#1e3a8a",  // blue-900
        },
      },
      animation: {
        "fade-in":   "fadeIn 0.3s ease-in-out",
        "slide-up":  "slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        "slide-down":"slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-in":  "scaleIn 0.2s ease-out",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn:    { from: { opacity: "0" }, to: { opacity: "1" } },
        slideUp:   { from: { transform: "translateY(10px)", opacity: "0" }, to: { transform: "translateY(0)", opacity: "1" } },
        slideDown: { from: { transform: "translateY(-10px)", opacity: "0" }, to: { transform: "translateY(0)", opacity: "1" } },
        scaleIn:   { from: { transform: "scale(0.95)", opacity: "0" }, to: { transform: "scale(1)", opacity: "1" } },
      },
      boxShadow: {
        "glow-blue":   "0 0 20px rgba(59, 130, 246, 0.3)",
        "glow-green":  "0 0 20px rgba(16, 185, 129, 0.3)",
        "glow-purple": "0 0 20px rgba(139, 92, 246, 0.3)",
        "glow-sm":     "0 0 10px rgba(255, 255, 255, 0.1)",
      },
    },
  },
  plugins: [
    // Uncomment sesuai kebutuhan project:
    // require("@tailwindcss/typography"),
    // require("@tailwindcss/forms"),
    // require("@tailwindcss/container-queries"),
  ],
}

export default config
