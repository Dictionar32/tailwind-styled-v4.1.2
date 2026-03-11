# next-tw-styled-starter

**Next.js 16 + Tailwind CSS v4 + tailwind-styled-v4** starter template.  
Clone, install, langsung bisa pakai tanpa setup manual.

## Stack

| Package | Version | Tujuan |
|---------|---------|--------|
| `next` | ^16 | React framework dengan App Router |
| `react` | ^19 | UI library |
| `tailwindcss` | ^4 | Utility-first CSS |
| `styled-components` | ^6 | CSS-in-JS engine |
| `tailwind-styled-v4` | ^1 | tw proxy + variants + plugins |
| `tailwind-merge` | ^3 | Class deduplication |
| `lucide-react` | latest | Icon set |
| `@radix-ui/*` | latest | Accessible primitives |

## Quick Start

```bash
# Clone
npx create-next-app my-app --example https://github.com/your-org/tailwind-styled-v4/tree/main/starters/next-starter

# Install
cd my-app && npm install

# Dev
npm run dev
```

## File Structure

```
├── app/
│   ├── layout.tsx          ← Root layout (theme + SSR registry)
│   ├── page.tsx            ← Home page
│   └── globals.css         ← Tailwind v4 CSS entry
├── components/
│   ├── ui/                 ← shadcn-style components (Button, Card, Badge, Input)
│   └── layout/             ← Layout components (Header, Footer, Sidebar)
├── lib/
│   ├── utils.ts            ← cn() helper
│   └── registry.tsx        ← styled-components SSR registry
├── styles/
│   └── tokens.ts           ← Design token definitions
├── scripts/
│   └── safelist.ts         ← Generate tailwind.safelist.json
├── next.config.ts          ← zero-runtime compiler config
└── tailwind.config.ts      ← Tailwind config with safelist
```

## Features Included

- ✅ Zero-runtime compile (`withTailwindStyled`)
- ✅ SSR support (`StyledComponentsRegistry`)
- ✅ Design token system (`loadDefaultTheme()`)
- ✅ Built-in plugins (`loadBuiltinPlugins()`)
- ✅ shadcn-style components (Button, Card, Badge, Input, Dialog)
- ✅ Dark mode (`class` strategy)
- ✅ Responsive props (`p={{ sm:4, md:6, lg:8 }}`)
- ✅ TypeScript strict mode
- ✅ ESLint + Prettier configured
- ✅ IntelliSense pre-configured (`.vscode/settings.json`)

## Component Examples

```tsx
// Template literal
const Card = tw.div`p-6 bg-zinc-900 rounded-2xl border border-zinc-800`

// Object config + variants
const Button = tw.button({
  base: "px-4 py-2 rounded-lg font-medium transition",
  variants: {
    variant: { primary: "bg-blue-600 text-white", ghost: "border" },
    size:    { sm: "h-8 text-sm", lg: "h-12 text-base" },
  },
  defaultVariants: { variant: "primary", size: "md" },
})

// Responsive props
<Box p={{ sm:4, md:6, lg:8 }} cols={{ base:1, md:2, lg:3 }} gap={4} display="grid" />

// Standalone cv() for shadcn compatibility
const badgeCv = cv({ base: "...", variants: { color: { blue: "..." } } })
<span className={badgeCv({ color: "blue" })}>Active</span>
```

## Customization

### Tambah Design Tokens

```ts
// styles/tokens.ts
import { setTheme } from "tailwind-styled-v4"

export function setupTokens() {
  setTheme({
    colors: {
      brand: "blue-600",
      "brand-hover": "blue-700",
      surface: "zinc-900",
      muted: "zinc-500",
    },
    radius: {
      card: "2xl",
      button: "lg",
    },
  })
}
```

### Tambah Custom Plugin

```ts
// lib/plugins.ts
import { registerPlugin } from "tailwind-styled-v4"

registerPlugin({
  name: "glass",
  props: {
    glass: (v) => v ? "bg-white/5 backdrop-blur-xl border border-white/10" : "",
  },
})
```

### Switch ke Runtime Mode (Development)

```ts
// next.config.ts
export default withTailwindStyled({ mode: "runtime" })(nextConfig)
```

## Scripts

```bash
npm run dev            # Development server
npm run build          # Production build (zero-runtime compile)
npm run build:safelist # Generate tailwind.safelist.json
npm run typecheck      # Type checking tanpa build
npm run lint           # ESLint
```
