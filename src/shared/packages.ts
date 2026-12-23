import { packagePrices, popularPackage, shopPackage, shopSubscriptionPrice, type PackagePrice } from '../data/packages'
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
  // The monthly price, for the shop only.
  subscriptionPrice: number | null
  whatsappHref: string
}

// Joins the package texts of the current language with their prices.
export function packageOffers(t: Dictionary, language: Language): PackageOffer[] {
  return t.packages.items.map((item, index) => {
    const { price, isStartingPrice, renewal } = packagePrices[index]
    return {
      ...item,
      price,
      priceLabel: isStartingPrice ? t.packages.from : t.packages.fixed,
      afterwards: renewalText(renewal, t, language),
      isPopular: index === popularPackage,
      subscriptionPrice: index === shopPackage ? shopSubscriptionPrice : null,
      whatsappHref: whatsappLink(`${t.packages.message} « ${item.name} ».`),
    }
  })
}

function renewalText(renewal: PackagePrice['renewal'], t: Dictionary, language: Language): string {
  if (!renewal) return t.packages.renewal.onQuote
  const amount = `${formatPrice(renewal.amount, language)} ${t.packages.currency}`
  return `${t.packages.renewal.then} ${amount} ${t.packages.renewal[renewal.period]}`
}

export function formatPrice(price: number, language: Language): string {
  // Latin digits in every language: that is what Algerian price tags use.
  return new Intl.NumberFormat(language === 'en' ? 'en-US' : 'fr-FR').format(price)
}
