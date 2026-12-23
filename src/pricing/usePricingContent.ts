import { useLanguage } from '../i18n/language'
import { pricingContent, type PricingContent } from './content'

export function usePricingContent(): PricingContent {
  const { language } = useLanguage()
  return pricingContent[language]
}
