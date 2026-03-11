import { defineConfig } from "vite"
import react            from "@vitejs/plugin-react"
import tailwindcss      from "@tailwindcss/vite"
import { tailwindStyledPlugin } from "tailwind-styled-v4/compiler"

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tailwindStyledPlugin({
      mode:             "zero-runtime",
      addDataAttr:      true,
      generateSafelist: true,
      scanDirs:         ["src"],
    }),
  ],
  build: {
    // Granular code splitting untuk tree-shaking optimal
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor":  ["react", "react-dom"],
          "styled-vendor": ["styled-components", "tailwind-merge"],
        },
      },
    },
    // Report bundle size
    reportCompressedSize: true,
  },
})
