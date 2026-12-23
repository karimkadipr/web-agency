import type { ServiceId } from '../data/services'
import type { ServiceLanguage } from '../routing/paths'
import { ar } from './content.ar'
import { fr } from './content.fr'

type Point = { title: string; text: string }
type Question = { question: string; answer: string }

export type ServiceText = {
  // Also the page's title in search results.
  title: string
  description: string
  lead: string
  features: Point[]
  fit: string[]
  questions: Question[]
}

export type ServicesContent = {
  home: string
  featuresTitle: string
  fitTitle: string
  examplesTitle: string
  priceTitle: string
  questionsTitle: string
  othersTitle: string
  message: string
  items: Record<ServiceId, ServiceText>
}

export const servicesContent: Record<ServiceLanguage, ServicesContent> = { fr, ar }
