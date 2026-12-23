import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { ServiceId } from '../src/data/services'
import { defaultLanguage, homePath, languagesOfPage, pathInLanguage, pricingPath, servicePath, serviceSlugs } from '../src/routing/paths'
import { resolveSiteUrl } from '../site-url'

// Pre-rendered like any page, then moved to 404.html, the file Vercel serves for unknown addresses.
export const notFoundPath = '/404'

// After the build: the files search engines and the host look for, next to the pre-rendered pages.
export async function writeStaticFiles(clientDirectory: string) {
  const siteUrl = resolveSiteUrl()
  await writeFile(join(clientDirectory, 'sitemap.xml'), sitemap(siteUrl))
  await writeFile(join(clientDirectory, 'robots.txt'), robots(siteUrl))
  await moveNotFoundPage(clientDirectory)
  await letTextLoadBeforeScripts(clientDirectory)
}

// The home page, the prices and the services, in each of their languages: the other pages are not meant for search results.
function sitemap(siteUrl: string): string {
  const services = Object.keys(serviceSlugs) as ServiceId[]
  const pages = [homePath(defaultLanguage), pricingPath(defaultLanguage), ...services.map((id) => servicePath(defaultLanguage, id))]
  const urls = pages.map((page) => sitemapEntries(siteUrl, page)).join('')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}</urlset>
`
}

// One entry per language of a page, each listing all of them.
function sitemapEntries(siteUrl: string, page: string): string {
  const languages = languagesOfPage(page)
  const url = (language: (typeof languages)[number]) => `${siteUrl}${pathInLanguage(page, language)}`
  const alternates = [
    ...languages.map((language) => alternateLink(language, url(language))),
    alternateLink('x-default', url(defaultLanguage)),
  ].join('')
  return languages.map((language) => `  <url>\n    <loc>${url(language)}</loc>\n${alternates}  </url>\n`).join('')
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

// On a slow phone connection the scripts compete with the page's text and fonts. The pages are readable
// without them, so the browser is told to fetch them last. React Router has no setting for this.
async function letTextLoadBeforeScripts(clientDirectory: string) {
  const files = await readdir(clientDirectory, { recursive: true })
  for (const file of files.filter((name) => name.endsWith('.html'))) {
    const path = join(clientDirectory, file)
    const html = await readFile(path, 'utf8')
    await writeFile(path, html.replaceAll('<link rel="modulepreload"', '<link rel="modulepreload" fetchpriority="low"'))
  }
}
