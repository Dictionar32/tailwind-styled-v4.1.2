"use client"

import React, { useState } from "react"
import { useServerInsertedHTML }        from "next/navigation"
import { ServerStyleSheet, StyleSheetManager } from "styled-components"

/**
 * StyledComponentsRegistry
 *
 * WAJIB untuk Next.js App Router + styled-components v6.
 * Mencegah FOUC (flash of unstyled content) saat SSR hydration.
 *
 * Cara pakai: wrap {children} di root layout.tsx
 */
export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  const [sheet] = useState(() => new ServerStyleSheet())

  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement()
    sheet.instance.clearTag()
    return <>{styles}</>
  })

  if (typeof window !== "undefined") return <>{children}</>

  return (
    <StyleSheetManager sheet={sheet.instance}>
      {children}
    </StyleSheetManager>
  )
}
