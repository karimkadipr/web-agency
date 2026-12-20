import { readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defaultLanguage, homePath, languageCodes, type Language } from '../src/routing/paths'
import { resolveSiteUrl } from '../site-url'

// Pre-rendered like any page, then moved to 404.html, the file Vercel serves for unknown addresses.
export const notFoundPath = '/404'

// After the build: the files search engines and the host look for, next to the pre-rendered pages.
export async function writeStaticFiles(clientDirectory: string) {
  const siteUrl = resolveSiteUrl()
  await writeFile(join(clientDirectory, 'sitemap.xml'), sitemap(siteUrl))
  await writeFile(join(clientDirectory, 'robots.txt'), robots(siteUrl))
  await moveNotFoundPage(clientDirectory)
}

// Only the home page in each language is listed: the other pages are not meant for search results.
function sitemap(siteUrl: string): string {
  const homeUrl = (language: Language) => `${siteUrl}${homePath(language)}`
  const alternates = [
    ...languageCodes.map((language) => alternateLink(language, homeUrl(language))),
    alternateLink('x-default', homeUrl(defaultLanguage)),
  ].join('')
  const urls = languageCodes.map((language) => `  <url>\n    <loc>${homeUrl(language)}</loc>\n${alternates}  </url>\n`).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>
`
}

function alternateLink(hrefLang: string, href: string): string {
  return `    <xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}"/>\n`
}

function robots(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
}

async function moveNotFoundPage(clientDirectory: string) {
  const prerendered = join(clientDirectory, notFoundPath, 'index.html')
  await writeFile(join(clientDirectory, '404.html'), await readFile(prerendered))
  await rm(join(clientDirectory, notFoundPath), { recursive: true })
}
