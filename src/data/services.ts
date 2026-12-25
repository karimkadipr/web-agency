import type { ProductId } from '../config'
import type { GallerySiteId } from './gallerySites'

// The services with a page of their own, in the order of the home page's list.
export type ServiceId = 'landing' | 'shop' | 'showcase'

export type ServiceStyle = {
  id: ServiceId
  surface: string
  // Shown in the hero.
  mainSite: GallerySiteId
  // Sites of the gallery. A service whose price is one of our products shows that product instead.
  examples: GallerySiteId[]
  // Where its price is: the position of its offer in the packages, or one of our products.
  price: { packageIndex: number } | { product: ProductId }
}

export const services: ServiceStyle[] = [
  { id: 'landing', surface: 'bg-pink', mainSite: 'triq', examples: ['triq', 'hadid', 'qasr'], price: { packageIndex: 0 } },
  { id: 'shop', surface: 'bg-lime', mainSite: 'bunn', examples: [], price: { product: 'shops' } },
  { id: 'showcase', surface: 'bg-lilac', mainSite: 'mizan', examples: ['mizan', 'sahn', 'kanoun'], price: { packageIndex: 1 } },
]

export function serviceOfPackage(index: number): ServiceStyle | undefined {
  return services.find(({ price }) => 'packageIndex' in price && price.packageIndex === index)
}

export function serviceStyle(id: ServiceId): ServiceStyle {
  return services.find((service) => service.id === id) ?? services[0]
}
