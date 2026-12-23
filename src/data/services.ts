import type { ProjectId } from './projects'

// The services with a page of their own, in the order of the home page's list.
export type ServiceId = 'landing' | 'shop' | 'showcase'

export type ServiceStyle = {
  id: ServiceId
  surface: string
  // Shown in the hero.
  mainProject: ProjectId
  examples: ProjectId[]
  // Position of its offer in the packages.
  packageIndex: number
}

export const services: ServiceStyle[] = [
  { id: 'landing', surface: 'bg-pink', mainProject: 'travel', examples: ['travel', 'training', 'shop'], packageIndex: 0 },
  { id: 'shop', surface: 'bg-lime', mainProject: 'shop', examples: ['shop', 'restaurant'], packageIndex: 2 },
  { id: 'showcase', surface: 'bg-lilac', mainProject: 'clinic', examples: ['clinic', 'restaurant', 'listings'], packageIndex: 1 },
]

export function serviceStyle(id: ServiceId): ServiceStyle {
  return services.find((service) => service.id === id) ?? services[0]
}
