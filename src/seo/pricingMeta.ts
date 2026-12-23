import type { MetaDescriptor } from 'react-router'
import { site } from '../config'
import { packagePrices, shopPackage, shopSubscriptionPrice } from '../data/packages'
import { dictionaries } from '../i18n/language'
import { pricingContent } from '../pricing/content'
import { homePath, languageFromPath, type Language } from '../routing/paths'
import { defaultVariant, variants } from '../variants/registry'
import { absoluteUrl, breadcrumbData, organizationData, pageMeta, withoutTrailingSlash } from './meta'

export function pricingMeta(pathname: string): MetaDescriptor[] {
  const language = languageFromPath(pathname)
  const { title, description } = pricingContent[language].meta
  const tags = pageMeta({
    pathname,
    title: `${title} | ${site.brand}`,
    description,
    themeColor: (variants.find((item) => item.id === defaultVariant) ?? variants[0]).paper,
    indexable: true,
  })
  return [...tags, pricingData(withoutTrailingSlash(pathname), language)]
}

// Tells search engines what each offer costs, and where the page sits in the site.
function pricingData(pathname: string, language: Language): MetaDescriptor {
  const { home, meta } = pricingContent[language]
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: meta.title,
          description: meta.description,
          url: absoluteUrl(pathname),
          provider: organizationData(language),
          areaServed: { '@type': 'Country', name: 'Algeria' },
          hasOfferCatalog: { '@type': 'OfferCatalog', name: meta.title, itemListElement: [...offersData(language), subscriptionData(language)] },
        },
        breadcrumbData([
          { name: home, pathname: homePath(language) },
          { name: meta.title, pathname },
        ]),
      ],
    },
  }
}

function offersData(language: Language) {
  return dictionaries[language].packages.items.map((item, index) => {
    const { price, isStartingPrice } = packagePrices[index]
    const amount = isStartingPrice ? { minPrice: price } : { price }
    return {
      '@type': 'Offer',
      name: item.name,
      description: item.text,
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'DZD', ...amount },
    }
  })
}

function subscriptionData(language: Language) {
  const { name, note } = pricingContent[language].shop.plans.subscription
  return {
    '@type': 'Offer',
    name: `${dictionaries[language].packages.items[shopPackage].name} : ${name}`,
    description: note,
    priceSpecification: { '@type': 'UnitPriceSpecification', priceCurrency: 'DZD', price: shopSubscriptionPrice, unitCode: 'MON' },
  }
}
