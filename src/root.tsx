import type { ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, type LinksFunction } from 'react-router'
import { projectStyle } from './data/projects'
import { headlineFont } from './fonts'
import { isRtlLanguage } from './i18n/language'
import { LanguageProvider } from './i18n/LanguageProvider'
import { pageStyles, pageStylesId } from './pageStyles'
import { usePageHandle } from './routing/page'
import { defaultLanguage, languageFromPath } from './routing/paths'
import { NotFound } from './shared/NotFound'
import { defaultVariant } from './variants/registry'

export const links: LinksFunction = () => [
  // Google Search shows the PNG; browsers prefer the SVG.
  { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96.png' },
  { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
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
        {page.variant === defaultVariant && <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={headlineFont(language)} />}
        <Meta />
        <style id={pageStylesId} dangerouslySetInnerHTML={{ __html: pageStyles }} />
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
