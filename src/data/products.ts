import type { ProductId } from '../config'
import type { Language } from '../routing/paths'
import { siteAddress } from './siteAddress'

// The software we make and run ourselves. The texts live in the i18n dictionaries.
export type ProductPageId = 'site' | 'clinics' | 'patients'

export type Product = {
  id: ProductId
  background: string
  ink: string
  // The pages of its own site, after the language in the address.
  pages: { id: ProductPageId; path: string }[]
}

export const products: Product[] = [
  { id: 'sahla', background: '#0c4ee9', ink: '#ffffff', pages: [{ id: 'clinics', path: '' }, { id: 'patients', path: 'patients/' }] },
  { id: 'stokaty', background: '#6950f3', ink: '#ffffff', pages: [{ id: 'site', path: '' }] },
  { id: 'shops', background: '#0b3b2d', ink: '#ffffff', pages: [{ id: 'site', path: '' }] },
]

export function findProduct(id: ProductId): Product {
  return products.find((product) => product.id === id) ?? products[0]
}

export function isOnline(product: Product): boolean {
  return siteAddress(product.id) !== ''
}

// The three sites share the same addresses: French at the root, the other languages in their own folder.
export function productPageUrl(product: Product, path: string, language: Language): string {
  const folder = language === 'fr' ? '/' : `/${language}/`
  return `${siteAddress(product.id)}${folder}${path}`
}

// Every product's site has its prices at the same address.
export function productPricesUrl(product: Product, language: Language): string {
  return productPageUrl(product, 'tarifs/', language)
}

export function productScreen(product: Product, language: Language): string {
  return `/products/${product.id}-${language}.webp`
}
