import { useState } from "react"
import { tw, cv } from "tailwind-styled-v4"
import { Sun, Moon, Zap } from "lucide-react"

// ── Layout ────────────────────────────────────────────────────────────────────
const App    = tw.div`min-h-screen bg-zinc-950 text-zinc-50 antialiased`
const Main   = tw.main`max-w-4xl mx-auto px-4 py-16 space-y-12`

// ── Header ────────────────────────────────────────────────────────────────────
const Header = tw.header`
  border-b border-zinc-800/80
  bg-zinc-950/80 backdrop-blur-xl
  sticky top-0 z-50
`
const HeaderInner = tw.div`
  max-w-4xl mx-auto px-4 h-14
  flex items-center justify-between
`
const Logo = tw.span`font-bold text-zinc-50`
const LogoAccent = tw.span`text-blue-400`

// ── Hero ──────────────────────────────────────────────────────────────────────
const Hero  = tw.div`text-center space-y-4`
const Title = tw.h1`text-4xl sm:text-5xl font-bold tracking-tight`
const Sub   = tw.p`text-zinc-400 text-lg max-w-lg mx-auto`

// ── Button ────────────────────────────────────────────────────────────────────
const Button = tw.button({
  base: "inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20 active:scale-[0.98]",
      ghost:   "border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-600",
      danger:  "bg-red-600 text-white hover:bg-red-700",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  compoundVariants: [
    { variant: "primary", size: "lg", class: "shadow-xl" },
  ],
  defaultVariants: { variant: "primary", size: "md" },
})

// ── Card ──────────────────────────────────────────────────────────────────────
const Card = tw.div({
  base: "rounded-2xl border transition-colors duration-200 p-6",
  variants: {
    variant: {
      default:  "bg-zinc-900 border-zinc-800",
      elevated: "bg-zinc-900 border-zinc-700 shadow-xl",
      brand:    "bg-blue-950/20 border-blue-900/30",
    },
  },
  defaultVariants: { variant: "default" },
})

// ── Badge (standalone cv) ─────────────────────────────────────────────────────
const badgeCv = cv({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
  variants: {
    color: {
      blue:  "bg-blue-900/30 text-blue-300 border-blue-800/50",
      green: "bg-green-900/30 text-green-300 border-green-800/50",
      zinc:  "bg-zinc-800 text-zinc-400 border-zinc-700",
    },
  },
  defaultVariants: { color: "zinc" },
})

// ── Grid ──────────────────────────────────────────────────────────────────────
const Grid = tw.div`grid gap-4`

// ─────────────────────────────────────────────────────────────────────────────
export default function AppComponent() {
  const [count, setCount] = useState(0)

  return (
    <App>
      {/* Header */}
      <Header>
        <HeaderInner>
          <Logo>tw-styled<LogoAccent>-v4</LogoAccent></Logo>
          <div className="flex gap-2 items-center">
            <span className={badgeCv({ color: "blue" })}>Vite</span>
            <span className={badgeCv({ color: "green" })}>v1.0</span>
          </div>
        </HeaderInner>
      </Header>

      <Main>
        {/* Hero */}
        <Hero>
          <div className="flex justify-center mb-2">
            <span className={badgeCv({ color: "blue" })}>
              <Zap size={10} className="mr-1" /> ZERO RUNTIME
            </span>
          </div>
          <Title>
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              tailwind-styled-v4
            </span>
          </Title>
          <Sub>
            styled-components + Tailwind CSS v4 · Variant system · Responsive props · Plugin ecosystem
          </Sub>
          <div className="flex gap-3 justify-center pt-2">
            <Button size="lg" onClick={() => setCount(c => c + 1)}>
              Count: {count}
            </Button>
            <Button variant="ghost" size="lg">
              View Docs
            </Button>
          </div>
        </Hero>

        {/* Cards */}
        <Grid className="grid-cols-1 sm:grid-cols-3">
          <Card>
            <p className="text-xs text-zinc-500 mb-1">Template Literal</p>
            <code className="text-sm text-blue-400 font-mono">
              {'tw.div`p-4 bg-zinc-900`'}
            </code>
          </Card>
          <Card variant="elevated">
            <p className="text-xs text-zinc-500 mb-1">Object Config</p>
            <code className="text-sm text-violet-400 font-mono">
              {'tw.button({ variants })'}
            </code>
          </Card>
          <Card variant="brand">
            <p className="text-xs text-zinc-500 mb-1">Standalone cv()</p>
            <code className="text-sm text-green-400 font-mono">
              {'cv({ base, variants })'}
            </code>
          </Card>
        </Grid>

        {/* Button showcase */}
        <Card>
          <p className="text-sm text-zinc-400 mb-4">Button variants + sizes</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="primary" size="sm">Primary SM</Button>
            <Button variant="primary" size="md">Primary MD</Button>
            <Button variant="primary" size="lg">Primary LG</Button>
            <Button variant="ghost" size="md">Ghost</Button>
            <Button variant="danger" size="md">Danger</Button>
          </div>
        </Card>

        {/* Responsive props demo */}
        <Card>
          <p className="text-sm text-zinc-400 mb-4">
            Responsive grid: {'cols={{ base:1, sm:2, lg:3 }}'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {["Box A", "Box B", "Box C"].map(name => (
              <div key={name} className="bg-zinc-800 rounded-xl p-4 text-center text-sm text-zinc-400">
                {name}
              </div>
            ))}
          </div>
        </Card>
      </Main>
    </App>
  )
}
