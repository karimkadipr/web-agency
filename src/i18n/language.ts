import { createContext, useContext } from 'react'
import type { Language } from '../routing/paths'
import { ar } from './ar'
import { en } from './en'
import { fr, type Dictionary } from './fr'

export type { Language } from '../routing/paths'

export const languages: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'ع' },
  { code: 'en', label: 'EN' },
]

export const dictionaries: Record<Language, Dictionary> = { fr, ar, en }

export type LanguageContextValue = {
  language: Language
  t: Dictionary
  isRtl: boolean
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider')
  return value
}

export function isRtlLanguage(language: Language): boolean {
  return language === 'ar'
}
