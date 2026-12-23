import type { MetaDescriptor } from 'react-router'
import { site } from '../config'
import type { ServiceId } from '../data/services'
import { homePath, languageFromPath, type ServiceLanguage } from '../routing/paths'
import { servicesContent } from '../services/content'
import { defaultVariant, variants } from '../variants/registry'
import { absoluteUrl, organizationData, pageMeta, withoutTrailingSlash } from './meta'

// Kept apart from meta.ts so the home page doesn't load the service texts.

// A service page answers one search, such as "création boutique en ligne Algérie".
export function serviceMeta(pathname: string, id: ServiceId): MetaDescriptor[] {
  const language = languageFromPath(pathname) as ServiceLanguage
  const { title, description } = servicesContent[language].items[id]
  const tags = pageMeta({
    pathname,
    title: `${title} | ${site.brand}`,
    description,
    themeColor: (variants.find((item) => item.id === defaultVariant) ?? variants[0]).paper,
    indexable: true,
  })
  return [...tags, serviceData(withoutTrailingSlash(pathname), language, id)]
}

// Tells search engines what this page offers, and where it sits in the site.
function serviceData(pathname: string, language: ServiceLanguage, id: ServiceId): MetaDescriptor {
  const { home, items } = servicesContent[language]
  const { title, description } = items[id]
  const breadcrumb = [
    { '@type': 'ListItem', position: 1, name: home, item: absoluteUrl(homePath(language)) },
    { '@type': 'ListItem', position: 2, name: title, item: absoluteUrl(pathname) },
  ]
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Service', name: title, description, url: absoluteUrl(pathname), provider: organizationData(language), areaServed: { '@type': 'Country', name: 'Algeria' } },
        { '@type': 'BreadcrumbList', itemListElement: breadcrumb },
      ],
    },
  }
}
