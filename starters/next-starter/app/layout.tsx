/**
 * app/layout.tsx — Root Layout
 */
import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { setupTokens }              from "@/styles/tokens"
import { loadBuiltinPlugins }        from "tailwind-styled-v4"
import StyledComponentsRegistry      from "@/lib/registry"

// Setup theme + plugins (server-side, sekali per cold start)
setupTokens()
loadBuiltinPlugins()

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const mono  = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" })

export const metadata: Metadata = {
  title:       { default: "My App", template: "%s | My App" },
  description: "Built with Next.js + tailwind-styled-v4",
}

export const viewport: Viewport = {
  themeColor:  "#09090b",
  colorScheme: "dark",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className="dark">
      <body className={`${inter.variable} ${mono.variable} font-sans bg-zinc-950 text-zinc-50 antialiased min-h-screen`}>
        <StyledComponentsRegistry>
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  )
}
