// Prices in Algerian dinars. The texts live in the i18n dictionaries, in the same order:
// landing page, business website, online shop, custom.
type Renewal = { amount: number; period: 'year' | 'month' }

export type PackagePrice = {
  price: number
  // A starting price depends on the project; the others are fixed.
  isStartingPrice: boolean
  // What the client pays once the first year is over. null means it is part of the quote.
  renewal: Renewal | null
}

export const packagePrices: PackagePrice[] = [
  { price: 35000, isStartingPrice: false, renewal: { amount: 12000, period: 'year' } },
  { price: 60000, isStartingPrice: false, renewal: { amount: 12000, period: 'year' } },
  { price: 75000, isStartingPrice: false, renewal: { amount: 2500, period: 'month' } },
  { price: 150000, isStartingPrice: true, renewal: null },
]

// The shop can also be paid by the month. The trial's length and the storage are in the pricing page's texts.
export const shopSubscriptionPrice = 2900
export const shopPackage = 2

// Index of the package highlighted as the most requested.
export const popularPackage = 1

// Extras, in the order of the pricing page's texts: a page, a language, twenty products.
export const extraPrices = [4000, 10000, 6000]
