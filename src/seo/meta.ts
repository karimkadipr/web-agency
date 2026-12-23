import type { MetaDescriptor } from 'react-router'
import { site } from '../config'
import { projectStyle, type ProjectId } from '../data/projects'
import { dictionaries } from '../i18n/language'
import { defaultLanguage, languageCodes, languageFromPath, languagesOfPage, pathInLanguage, type Language } from '../routing/paths'
import { defaultVariant, variants, type VariantId } from '../variants/registry'

type PageMeta = {
  pathname: string
  title: string
  description: string
  themeColor: string
  // Only the agency's own pages are meant for search results: the home page and the services.
  indexable: boolean
}

// The home page in one design variant. Only the default variant is indexed; the others exist for comparing.
export function portfolioMeta(pathname: string, variant: VariantId): MetaDescriptor[] {
  const t = dictionaries[languageFromPath(pathname)]
  const isHomePage = variant === defaultVariant
  const tags = pageMeta({
    pathname,
    title: `${t.meta.title} | ${site.brand}`,
    description: t.meta.description,
    themeColor: variants.find((item) => item.id === variant)?.paper ?? variants[0].paper,
    indexable: isHomePage,
  })
  return isHomePage ? [...tags, businessData(languageFromPath(pathname))] : tags
}

// A concept page is a showcase for an invented business, so it stays out of search results.
export function projectMeta(pathname: string, id: ProjectId): MetaDescriptor[] {
  const t = dictionaries[languageFromPath(pathname)]
  const text = t.projects[id]
  return pageMeta({
    pathname,
    title: `${text.name} · ${t.work.concept} ${site.brand}`,
    description: text.summary,
    themeColor: projectStyle(id).background,
    indexable: false,
  })
}

export function absoluteUrl(pathname: string): string {
  return `${__SITE_URL__}${pathname}`
}

export function pageMeta(page: PageMeta): MetaDescriptor[] {
  const pathname = withoutTrailingSlash(page.pathname)
  return [
    { title: page.title },
    { name: 'description', content: page.description },
    { name: 'theme-color', content: page.themeColor },
    { name: 'robots', content: page.indexable ? 'max-image-preview:large' : 'noindex' },
    { tagName: 'link', rel: 'canonical', href: absoluteUrl(pathname) },
    ...languageAlternates(pathname),
    ...socialPreview(page, pathname),
  ]
}

// Tells search engines who we are and what the site is called.
// Google reads the site's name from the domain's root, so both point there and not to /fr.
function businessData(language: Language): MetaDescriptor {
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@graph': [websiteData(), organizationData(language)],
    },
  }
}

const organizationId = absoluteUrl('/#organization')

function websiteData() {
  return {
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: site.brand,
    url: absoluteUrl('/'),
    inLanguage: languageCodes,
    publisher: { '@id': organizationId },
  }
}

export function organizationData(language: Language) {
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: site.brand,
    description: dictionaries[language].meta.description,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/logo.png'),
    image: absoluteUrl('/og-image.png'),
    email: site.email,
    telephone: `+${site.whatsappNumber}`,
    areaServed: { '@type': 'Country', name: 'Algeria' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.email,
      telephone: `+${site.whatsappNumber}`,
      areaServed: 'DZ',
      availableLanguage: languageCodes,
    },
  }
}

// The path from the home page to this one, shown above its title in search results.
export function breadcrumbData(steps: { name: string; pathname: string }[]) {
  const itemListElement = steps.map(({ name, pathname }, index) => ({ '@type': 'ListItem', position: index + 1, name, item: absoluteUrl(pathname) }))
  return { '@type': 'BreadcrumbList', itemListElement }
}

// Tells search engines where the same page is in each language.
function languageAlternates(pathname: string): MetaDescriptor[] {
  const alternate = (hrefLang: string, language: Language) => ({
    tagName: 'link',
    rel: 'alternate',
    hrefLang,
    href: absoluteUrl(pathInLanguage(pathname, language)),
  })
  return [...languagesOfPage(pathname).map((language) => alternate(language, language)), alternate('x-default', defaultLanguage)]
}

// The card shown when the page is shared on WhatsApp, Facebook, LinkedIn or X.
function socialPreview(page: PageMeta, pathname: string): MetaDescriptor[] {
  const language = languageFromPath(pathname)
  return [
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: site.brand },
    { property: 'og:title', content: page.title },
    { property: 'og:description', content: page.description },
    { property: 'og:url', content: absoluteUrl(pathname) },
    { property: 'og:locale', content: socialLocales[language] },
    { property: 'og:image', content: absoluteUrl('/og-image.png') },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: page.title },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}

const socialLocales: Record<Language, string> = { fr: 'fr_FR', ar: 'ar_AR', en: 'en_GB' }

export function withoutTrailingSlash(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
}
