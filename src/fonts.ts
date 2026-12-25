import type { LinkDescriptor } from 'react-router'
import bricolageLatin from './fonts/bricolage-grotesque.woff2?url'
import cairoArabic from './fonts/cairo.woff2?url'
import type { Language } from './routing/paths'

// The home page's headline font, fetched early so the title doesn't change shape while the page opens.
export function headlineFont(language: Language): string {
  return language === 'ar' ? cairoArabic : bricolageLatin
}

// Fonts of the Editorial, Studio and Bold designs.
const designFonts =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Cairo:wght@400..900&family=Noto+Kufi+Arabic:wght@400..700&display=swap'

// For the two designs we didn't keep. The home page only uses fonts.css.
export const googleFontLinks: LinkDescriptor[] = [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'stylesheet', href: designFonts },
]
