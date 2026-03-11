# vite-tw-styled-starter

**Vite 5 + React 19 + Tailwind CSS v4 + tailwind-styled-v4** starter.

## Quick Start

```bash
npm install && npm run dev
```

## Scripts

```bash
npm run dev            # Dev server (http://localhost:5173)
npm run build          # Production build
npm run typecheck      # TypeScript check
npm run build:safelist # Generate tailwind.safelist.json
```

## Key Files

- `vite.config.ts` — Vite + Tailwind v4 + zero-runtime plugin
- `src/main.tsx`   — Entry: loadDefaultTheme() + loadBuiltinPlugins()
- `src/App.tsx`    — Demo: template literal, object config, cv(), responsive props
- `src/index.css`  — `@import "tailwindcss"` (Tailwind v4 CSS-first)
