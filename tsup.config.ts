import { defineConfig } from "tsup"

export default defineConfig([
  // ── Main runtime bundle ────────────────────────────────────────────────────
  {
    name: "main",
    entry: { index: "src/index.ts" },
    format: ["cjs", "esm"],
    dts: true,
    sourcemap: true,
    splitting: true,
    clean: true,
    minify: true,
    target: "es2020",
    outDir: "dist",
    external: [
      "react",
      "react-dom",
      "styled-components",
      "clsx",
      "tailwind-merge",
      "fs",
      "path",
    ],
    esbuildOptions(opts) {
      opts.banner = {
        js: "/* tailwind-styled-v4 | MIT | https://github.com/your-org/tailwind-styled-v4 */",
      }
    },
    treeshake: true,
  },

  // ── Compiler sub-path (Node.js only — build tools) ────────────────────────
  {
    name: "compiler",
    entry: { "compiler/index": "src/compiler/index.ts" },
    format: ["cjs", "esm"],
    dts: true,
    sourcemap: true,
    splitting: false,
    clean: false,
    minify: false,
    target: "node18",
    outDir: "dist",
    platform: "node",
    external: [
      "react",
      "react-dom",
      "styled-components",
      "clsx",
      "tailwind-merge",
      "fs",
      "path",
      "os",
    ],
  },

  // ── Webpack loader (CJS only, Node.js) ────────────────────────────────────
  {
    name: "webpack-loader",
    entry: { "webpack-loader": "src/compiler/webpackLoader.ts" },
    format: ["cjs"],
    dts: false,
    sourcemap: false,
    clean: false,
    minify: false,
    target: "node18",
    outDir: "dist",
    platform: "node",
    external: ["fs", "path"],
  },

  // ── Turbopack loader (CJS only, Node.js) ─────────────────────────────────
  {
    name: "turbopack-loader",
    entry: { "turbopack-loader": "src/compiler/turbopackLoader.ts" },
    format: ["cjs"],
    dts: false,
    sourcemap: false,
    clean: false,
    minify: false,
    target: "node18",
    outDir: "dist",
    platform: "node",
    external: ["fs", "path"],
  },
])
