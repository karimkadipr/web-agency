import { packagePrices, popularPackage } from '../data/packages'
import type { Dictionary } from '../i18n/fr'
import type { Language } from '../i18n/language'
import { whatsappLink } from '../lib/whatsapp'

export type PackageOffer = {
  name: string
  text: string
  features: string[]
  price: number | null
  isPopular: boolean
  whatsappHref: string
}

// Joins the package texts of the current language with their prices.
export function packageOffers(t: Dictionary): PackageOffer[] {
  return t.packages.items.map((item, index) => ({
    ...item,
    price: packagePrices[index],
    isPopular: index === popularPackage,
    whatsappHref: whatsappLink(`${t.packages.message} « ${item.name} ».`),
  }))
}

export function formatPrice(price: number, language: Language): string {
  // Latin digits in every language: that is what Algerian price tags use.
  return new Intl.NumberFormat(language === 'en' ? 'en-US' : 'fr-FR').format(price)
}
