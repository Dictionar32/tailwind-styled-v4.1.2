import type { NextConfig } from "next"
import { withTailwindStyled } from "tailwind-styled-v4/compiler"

const nextConfig: NextConfig = {
  // styled-components SSR (Next.js built-in transformer)
  compiler: {
    styledComponents: true,
  },
  // React 19 compiler
  experimental: {
    reactCompiler: true,
  },
}

export default withTailwindStyled({
  // "zero-runtime" di production: class jadi static string, 0kb JS overhead
  // "runtime" di dev: class di-resolve di browser, mudah debug
  mode: process.env.NODE_ENV === "production" ? "zero-runtime" : "runtime",

  // Inject data-tw="tw-xxxxx" attribute di dev mode untuk DevTools
  addDataAttr: process.env.NODE_ENV !== "production",

  // Auto-generate tailwind.safelist.json saat build
  generateSafelist: true,

  // Direktori yang discan
  scanDirs: ["app", "components", "lib", "styles"],
})(nextConfig)
