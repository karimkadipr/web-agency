import { useLanguage, type Language } from '../../i18n/language'
import { formatPrice } from '../../shared/packages'

// Each concept page keeps its own texts in three languages, next to the page.
export function useCopy<Copy>(copy: Record<Language, Copy>): Copy {
  const { language } = useLanguage()
  return copy[language]
}

// "1 600 DA", or "1 600 دج" in Arabic. Latin digits everywhere, as on Algerian price tags.
export function formatDinars(amount: number, language: Language): string {
  return `${formatPrice(amount, language)} ${language === 'ar' ? 'دج' : 'DA'}`
}

export function useDinars(): (amount: number) => string {
  const { language } = useLanguage()
  return (amount) => formatDinars(amount, language)
}

const dateLocales: Record<Language, string> = { fr: 'fr-FR', ar: 'ar-DZ', en: 'en-GB' }

// "12 février 2027", or "12 فيفري 2027" with the Algerian month names in Arabic.
export function useLongDate(options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }): (isoDate: string) => string {
  const { language } = useLanguage()
  const format = new Intl.DateTimeFormat(dateLocales[language], { ...options, numberingSystem: 'latn' })
  return (isoDate) => format.format(new Date(`${isoDate}T12:00:00`))
}
