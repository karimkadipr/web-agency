import type { ProductId } from '../config'
import type { ProjectId } from './projects'

// The services with a page of their own, in the order of the home page's list.
export type ServiceId = 'landing' | 'shop' | 'showcase'

export type ServiceStyle = {
  id: ServiceId
  surface: string
  // Shown in the hero.
  mainProject: ProjectId
  examples: ProjectId[]
  // Where its price is: the position of its offer in the packages, or one of our products.
  price: { packageIndex: number } | { product: ProductId }
}

export const services: ServiceStyle[] = [
  { id: 'landing', surface: 'bg-pink', mainProject: 'travel', examples: ['travel', 'training', 'shop'], price: { packageIndex: 0 } },
  { id: 'shop', surface: 'bg-lime', mainProject: 'shop', examples: ['shop', 'restaurant'], price: { product: 'shops' } },
  { id: 'showcase', surface: 'bg-lilac', mainProject: 'clinic', examples: ['clinic', 'restaurant', 'listings'], price: { packageIndex: 1 } },
]

export function serviceOfPackage(index: number): ServiceStyle | undefined {
  return services.find(({ price }) => 'packageIndex' in price && price.packageIndex === index)
}

export function serviceStyle(id: ServiceId): ServiceStyle {
  return services.find((service) => service.id === id) ?? services[0]
}
