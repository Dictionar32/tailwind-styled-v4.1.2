/**
 * app/page.tsx — Home page starter
 *
 * Contoh penggunaan semua fitur tailwind-styled-v4:
 * template literals, object config, cv(), responsive props, extend()
 */
import { tw, cv } from "tailwind-styled-v4"
import { ArrowRight, Zap, Code2, Palette, Layers } from "lucide-react"

// ── Layout ────────────────────────────────────────────────────────────────────

const Page    = tw.main`min-h-screen bg-zinc-950`
const Section = tw.section`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16`

// ── Hero ──────────────────────────────────────────────────────────────────────

const Hero = tw.div`
  text-center py-24 space-y-6
`
const HeroTitle = tw.h1`
  text-5xl sm:text-6xl lg:text-7xl
  font-bold tracking-tight text-zinc-50
  leading-none
`
const HeroAccent = tw.span`
  bg-gradient-to-r from-blue-400 to-violet-400
  bg-clip-text text-transparent
`
const HeroSub = tw.p`
  text-lg sm:text-xl text-zinc-400
  max-w-2xl mx-auto leading-relaxed
`
const HeroCta = tw.div`flex items-center justify-center gap-4 pt-4`

// ── Buttons ───────────────────────────────────────────────────────────────────

const Button = tw.button({
  base: "inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer select-none",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25 active:scale-[0.98]",
      ghost:   "border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:border-zinc-600",
      outline: "border border-blue-600/50 text-blue-400 hover:bg-blue-600/10",
    },
    size: {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-5 text-sm",
      lg: "h-12 px-6 text-base",
    },
  },
  compoundVariants: [
    { variant: "primary", size: "lg", class: "shadow-xl shadow-blue-600/30" },
  ],
  defaultVariants: { variant: "primary", size: "md" },
})

// ── Feature cards ─────────────────────────────────────────────────────────────

const Grid = tw.div`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`

const FeatureCard = tw.div({
  base: "rounded-2xl border p-5 transition-all duration-200 group",
  variants: {
    variant: {
      default: "bg-zinc-900 border-zinc-800 hover:border-zinc-700",
      blue:    "bg-blue-950/20 border-blue-900/30 hover:border-blue-700/50",
      violet:  "bg-violet-950/20 border-violet-900/30 hover:border-violet-700/50",
      green:   "bg-green-950/20 border-green-900/30 hover:border-green-700/50",
      amber:   "bg-amber-950/20 border-amber-900/30 hover:border-amber-700/50",
    },
  },
  defaultVariants: { variant: "default" },
})

const CardIcon = tw.div`
  w-10 h-10 rounded-xl flex items-center justify-center mb-4
  transition-transform duration-200 group-hover:scale-110
`
const CardTitle = tw.h3`font-semibold text-zinc-100 mb-1`
const CardDesc  = tw.p`text-sm text-zinc-500 leading-relaxed`

// ── Code block ────────────────────────────────────────────────────────────────

const CodeCard = tw.div`
  rounded-2xl border border-zinc-800 bg-zinc-900
  overflow-hidden
`
const CodeHeader = tw.div`
  flex items-center gap-2 px-4 py-3 border-b border-zinc-800
`
const CodeDot    = tw.span`w-3 h-3 rounded-full`
const CodeBody   = tw.pre`
  p-5 text-sm font-mono text-zinc-300
  leading-relaxed overflow-x-auto
`

// ── Badge (via cv) ─────────────────────────────────────────────────────────────

const badge = cv({
  base: "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium border",
  variants: {
    color: {
      blue:   "bg-blue-900/30 text-blue-300 border-blue-800/50",
      violet: "bg-violet-900/30 text-violet-300 border-violet-800/50",
      green:  "bg-green-900/30 text-green-300 border-green-800/50",
      zinc:   "bg-zinc-800 text-zinc-400 border-zinc-700",
    },
  },
  defaultVariants: { color: "zinc" },
})

// ── Page sections ─────────────────────────────────────────────────────────────

const Divider  = tw.hr`border-zinc-800`
const Heading2 = tw.h2`text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight mb-2`
const SubText  = tw.p`text-zinc-400 mb-8`

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <Page>
      {/* ── Hero ── */}
      <Section>
        <Hero>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className={badge({ color: "blue" })}>NEW</span>
            <span className={badge({ color: "zinc" })}>tailwind-styled-v4 v1.0</span>
          </div>

          <HeroTitle>
            Styling yang<br />
            <HeroAccent>lebih pintar</HeroAccent>
          </HeroTitle>

          <HeroSub>
            Template literals · Object config · Variant system ·
            Responsive props · Zero-runtime compile · Plugin ecosystem
          </HeroSub>

          <HeroCta>
            <Button variant="primary" size="lg">
              Get Started <ArrowRight size={16} />
            </Button>
            <Button variant="ghost" size="lg">
              View Docs
            </Button>
          </HeroCta>
        </Hero>
      </Section>

      <Divider />

      {/* ── Feature cards ── */}
      <Section>
        <Heading2>Semua yang kamu butuhkan</Heading2>
        <SubText>Satu library untuk semua kebutuhan styling React</SubText>

        <Grid>
          <FeatureCard variant="blue">
            <CardIcon className="bg-blue-900/40">
              <Zap size={20} className="text-blue-400" />
            </CardIcon>
            <CardTitle>Zero-Runtime</CardTitle>
            <CardDesc>
              Semua tw.tag dikompilasi ke static className saat build.
              0kb runtime overhead di production.
            </CardDesc>
          </FeatureCard>

          <FeatureCard variant="violet">
            <CardIcon className="bg-violet-900/40">
              <Layers size={20} className="text-violet-400" />
            </CardIcon>
            <CardTitle>Variant System</CardTitle>
            <CardDesc>
              CVA-style variants, compound variants, dan default variants.
              Full TypeScript autocomplete.
            </CardDesc>
          </FeatureCard>

          <FeatureCard variant="green">
            <CardIcon className="bg-green-900/40">
              <Code2 size={20} className="text-green-400" />
            </CardIcon>
            <CardTitle>Responsive Props</CardTitle>
            <CardDesc>
              {'p={{ sm:4, md:6, lg:8 }}'} — responsive shorthand
              untuk semua 80+ tw props.
            </CardDesc>
          </FeatureCard>

          <FeatureCard variant="amber">
            <CardIcon className="bg-amber-900/40">
              <Palette size={20} className="text-amber-400" />
            </CardIcon>
            <CardTitle>Plugin System</CardTitle>
            <CardDesc>
              Extensible via registerPlugin(). Glass, glow, gradient-text,
              dan 6 built-in plugins.
            </CardDesc>
          </FeatureCard>
        </Grid>
      </Section>

      <Divider />

      {/* ── Code preview ── */}
      <Section>
        <Heading2>Kode yang bersih</Heading2>
        <SubText>Tiga cara mendefinisikan komponen — pilih yang paling cocok</SubText>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CodeCard>
            <CodeHeader>
              <CodeDot className="bg-red-500" />
              <CodeDot className="bg-yellow-500" />
              <CodeDot className="bg-green-500" />
              <span className="text-xs text-zinc-500 ml-2">Template literal</span>
            </CodeHeader>
            <CodeBody>{`const Card = tw.div\`
  p-6 rounded-2xl
  bg-zinc-900
  border border-zinc-800
\`

const HeroCard = Card.extend\`
  shadow-2xl
  ring-1 ring-zinc-700
\``}</CodeBody>
          </CodeCard>

          <CodeCard>
            <CodeHeader>
              <CodeDot className="bg-red-500" />
              <CodeDot className="bg-yellow-500" />
              <CodeDot className="bg-green-500" />
              <span className="text-xs text-zinc-500 ml-2">Object config + variants</span>
            </CodeHeader>
            <CodeBody>{`const Button = tw.button({
  base: "px-4 py-2 rounded-lg font-medium",
  variants: {
    variant: {
      primary: "bg-blue-600 text-white",
      ghost:   "border border-zinc-700",
    },
    size: {
      sm: "h-8 text-sm",
      lg: "h-12 text-base",
    },
  },
  defaultVariants: { variant: "primary" },
})`}</CodeBody>
          </CodeCard>
        </div>
      </Section>
    </Page>
  )
}
