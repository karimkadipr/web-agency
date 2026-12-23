import type { ProjectId } from '../data/projects'
import type { ServiceId } from '../data/services'
import { defaultVariant, type VariantId } from '../variants/registry'

// Every page of the site lives under its language: /fr, /ar, /en.
export const languageCodes = ['fr', 'ar', 'en'] as const
export type Language = (typeof languageCodes)[number]
export const defaultLanguage: Language = 'fr'

// The last part of each concept page's address: /fr/work/zitouna.
export const projectSlugs = {
  shop: 'zitouna',
  restaurant: 'maison-lina',
  clinic: 'cabinet-nour',
  travel: 'rihla-voyages',
  listings: 'bayt-immo',
  training: 'kalima',
} satisfies Record<ProjectId, string>

// The address of each service page: /fr/boutique-en-ligne. The same in every language, so links stay readable.
export const serviceSlugs = {
  landing: 'landing-page',
  shop: 'boutique-en-ligne',
  showcase: 'site-vitrine',
} satisfies Record<ServiceId, string>

export const pricingSlug = 'tarifs'

// The service pages are written in these languages only.
export const serviceLanguages = ['fr', 'ar'] as const satisfies Language[]
export type ServiceLanguage = (typeof serviceLanguages)[number]

export function homePath(language: Language): string {
  return `/${language}`
}

// The default variant is the home page itself; the others are kept for comparing designs.
export function variantPath(language: Language, variant: VariantId): string {
  return variant === defaultVariant ? homePath(language) : `/${language}/design/${variant}`
}

export function projectPath(language: Language, id: ProjectId): string {
  return `/${language}/work/${projectSlugs[id]}`
}

export function servicePath(language: Language, id: ServiceId): string {
  return `/${language}/${serviceSlugs[id]}`
}

export function pricingPath(language: Language): string {
  return `/${language}/${pricingSlug}`
}

export function hasServicePages(language: Language): language is ServiceLanguage {
  return serviceLanguages.some((code) => code === language)
}

// The languages a page exists in.
export function languagesOfPage(pathname: string): readonly Language[] {
  return isServicePath(pathname) ? serviceLanguages : languageCodes
}

export function languageFromPath(pathname: string): Language {
  const firstSegment = pathname.split('/')[1]
  return isLanguage(firstSegment) ? firstSegment : defaultLanguage
}

// The same page in another language: only the first segment of the path changes.
// Where that page doesn't exist, the home page.
export function pathInLanguage(pathname: string, language: Language): string {
  if (!languagesOfPage(pathname).includes(language)) return homePath(language)
  const [, ...rest] = pathname.split('/').filter((segment) => segment !== '')
  return ['', language, ...rest].join('/')
}

function isServicePath(pathname: string): boolean {
  const slug = pathname.split('/')[2]
  return Object.values(serviceSlugs).some((serviceSlug) => serviceSlug === slug)
}

function isLanguage(value: string | undefined): value is Language {
  return languageCodes.some((code) => code === value)
}
