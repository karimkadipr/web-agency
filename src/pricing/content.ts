import type { Language } from '../routing/paths'
import { ar } from './content.ar'
import { en } from './content.en'
import { fr } from './content.fr'

export type ShopPlanText = { name: string; text: string; features: string[]; cta: string }

export type PricingContent = {
  meta: { title: string; description: string }
  home: string
  title: string
  lead: string
  details: string
  shop: {
    title: string
    lead: string
    plans: { subscription: ShopPlanText & { note: string; message: string }; oneTime: ShopPlanText }
    features: string[]
    screenshot: string
    caption: string
  }
  runningCosts: {
    title: string
    lead: string
    reasons: { title: string; text: string }[]
    // A site, a shop paid once, a shop on subscription.
    rows: { name: string; text: string }[]
    stopping: string
  }
  extras: { title: string; lead: string; items: string[] }
  questionsTitle: string
  questions: { question: string; answer: string }[]
}

export const pricingContent: Record<Language, PricingContent> = { fr, ar, en }
