import type { Language } from '../routing/paths'
import { ar } from './content.ar'
import { en } from './content.en'
import { fr } from './content.fr'

export type PricingContent = {
  meta: { title: string; description: string }
  home: string
  title: string
  lead: string
  details: string
  runningCosts: {
    title: string
    lead: string
    reasons: { title: string; text: string }[]
    row: { name: string; text: string }
    stopping: string
  }
  extras: { title: string; lead: string; items: string[] }
  questionsTitle: string
  questions: { question: string; answer: string }[]
}

export const pricingContent: Record<Language, PricingContent> = { fr, ar, en }
