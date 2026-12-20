import type { ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, type LinksFunction } from 'react-router'
import { projectStyle } from './data/projects'
import { isRtlLanguage } from './i18n/language'
import { LanguageProvider } from './i18n/LanguageProvider'
import { usePageHandle } from './routing/page'
import { defaultLanguage, languageFromPath } from './routing/paths'
import { NotFound } from './shared/NotFound'
import './index.css'

export const links: LinksFunction = () => [
  { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'stylesheet', href: variantFonts },
  { rel: 'stylesheet', href: conceptFonts },
]

// The HTML document around every page. Its language, direction, variant and background come from the route.
export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const page = usePageHandle()
  const language = page.notFound ? defaultLanguage : languageFromPath(pathname)
  const background = page.project ? projectStyle(page.project).background : undefined

  return (
    <html lang={language} dir={isRtlLanguage(language) ? 'rtl' : 'ltr'} data-variant={page.variant}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      {/* The body colour shows when a page is pulled past its ends on a phone. */}
      <body style={background ? { background } : undefined}>
        <LanguageProvider language={language}>{children}</LanguageProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: { error: unknown }) {
  if (isRouteErrorResponse(error) && error.status === 404) return <NotFound />
  return <p className="p-8">Something went wrong. Please reload the page.</p>
}

// Fonts of the three site variants (Editorial, Studio, Bold).
const variantFonts =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&family=Amiri:wght@400;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Cairo:wght@400..900&family=Noto+Kufi+Arabic:wght@400..700&display=swap'

// Fonts of the concept project pages and their previews.
const conceptFonts =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700&family=DM+Serif+Display:ital@0;1&family=Reem+Kufi:wght@400..700&family=Tajawal:wght@400;500;700;800&display=swap'
