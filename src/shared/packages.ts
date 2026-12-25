import { packagePrices, popularPackage } from '../data/packages'
import type { Dictionary } from '../i18n/fr'
import type { Language } from '../i18n/language'
import { whatsappLink } from '../lib/whatsapp'

export type PackageOffer = {
  name: string
  text: string
  features: string[]
  price: number
  // "Fixed price" or "From".
  priceLabel: string
  // What it costs after the first year.
  afterwards: string
  isPopular: boolean
  whatsappHref: string
}

// Joins the package texts of the current language with their prices.
export function packageOffers(t: Dictionary, language: Language): PackageOffer[] {
  return t.packages.items.map((item, index) => {
    const { price, isStartingPrice, yearlyRenewal } = packagePrices[index]
    return {
      ...item,
      price,
      priceLabel: isStartingPrice ? t.packages.from : t.packages.fixed,
      afterwards: renewalText(yearlyRenewal, t, language),
      isPopular: index === popularPackage,
      whatsappHref: whatsappLink(`${t.packages.message} « ${item.name} ».`),
    }
  })
}

function renewalText(yearlyRenewal: number | null, t: Dictionary, language: Language): string {
  if (yearlyRenewal === null) return t.packages.renewal.onQuote
  return `${t.packages.renewal.then} ${formatPrice(yearlyRenewal, language)} ${t.packages.currency} ${t.packages.renewal.year}`
}

export function formatPrice(price: number, language: Language): string {
  // Latin digits in every language: that is what Algerian price tags use.
  return new Intl.NumberFormat(language === 'en' ? 'en-US' : 'fr-FR').format(price)
}
