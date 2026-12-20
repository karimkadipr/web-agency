import type { CSSProperties, ReactNode } from 'react'
import { useLanguage } from '../../i18n/language'

// A font pair for Latin and Arabic text. The one for the current language comes first.
export type FontPair = { latin: string; arabic: string }

type BrandFrameProps = {
  display: FontPair
  body: FontPair
  background: string
  ink: string
  children: ReactNode
}

// The outer frame of a concept page: its colours, its body font, and its display font
// (used through the font-brand class).
export function BrandFrame({ display, body, background, ink, children }: BrandFrameProps) {
  const { isRtl } = useLanguage()
  const style = {
    '--brand-display': fontStack(display, isRtl),
    fontFamily: fontStack(body, isRtl),
    background,
    color: ink,
  } as CSSProperties

  return (
    <div style={style} className="min-h-screen antialiased">
      {children}
    </div>
  )
}

function fontStack(pair: FontPair, isRtl: boolean): string {
  const [first, second] = isRtl ? [pair.arabic, pair.latin] : [pair.latin, pair.arabic]
  return `"${first}", "${second}", system-ui, sans-serif`
}
