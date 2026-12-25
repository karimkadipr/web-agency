// Prices in Algerian dinars. The texts live in the i18n dictionaries, in the same order:
// landing page, business website, custom.
// Our software is not here: each product has its prices on its own site.
export type PackagePrice = {
  price: number
  // A starting price depends on the project; the others are fixed.
  isStartingPrice: boolean
  // What the client pays each year once the first one is over. null means it is part of the quote.
  yearlyRenewal: number | null
}

// A landing page or a business website, each year after the first.
export const siteRenewal = 12000

export const packagePrices: PackagePrice[] = [
  { price: 35000, isStartingPrice: false, yearlyRenewal: siteRenewal },
  { price: 60000, isStartingPrice: false, yearlyRenewal: siteRenewal },
  { price: 150000, isStartingPrice: true, yearlyRenewal: null },
]

// Index of the package highlighted as the most requested.
export const popularPackage = 1

// Extras, in the order of the pricing page's texts: a page, a language.
export const extraPrices = [4000, 10000]
