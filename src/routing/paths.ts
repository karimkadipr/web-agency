import type { ProjectId } from '../data/projects'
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

export function languageFromPath(pathname: string): Language {
  const firstSegment = pathname.split('/')[1]
  return isLanguage(firstSegment) ? firstSegment : defaultLanguage
}

// The same page in another language: only the first segment of the path changes.
export function pathInLanguage(pathname: string, language: Language): string {
  const [, , ...rest] = pathname.split('/')
  return ['', language, ...rest].join('/')
}

function isLanguage(value: string | undefined): value is Language {
  return languageCodes.some((code) => code === value)
}
