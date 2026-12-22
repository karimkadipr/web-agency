import type { LinkDescriptor } from 'react-router'
import bricolageLatin from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2?url'
import cairoArabic from '@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2?url'
import type { Language } from './routing/paths'

// The home page's headline font, fetched early so the title doesn't change shape while the page opens.
export function headlineFont(language: Language): string {
  return language === 'ar' ? cairoArabic : bricolageLatin
}

// Fonts of the Editorial, Studio and Bold designs.
const designFonts =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Cairo:wght@400..900&family=Noto+Kufi+Arabic:wght@400..700&display=swap'

// Fonts of the concept project pages.
const conceptFonts =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=DM+Serif+Display:ital@0;1&family=Reem+Kufi:wght@400..700&family=Tajawal:wght@400;500;700;800&display=swap'

// For the concept pages and the two designs we didn't keep. The home page only uses fonts.css.
export const googleFontLinks: LinkDescriptor[] = [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'stylesheet', href: designFonts },
  { rel: 'stylesheet', href: conceptFonts },
]
