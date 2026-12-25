import { useLanguage } from '../../i18n/language'
import { usePageHandle } from '../../routing/page'
import { homePath, pricingPath } from '../../routing/paths'
import type { Link } from '../../shared/links'

// The home page's sections and the prices. Service pages and the pricing page have their own questions and contact form.
export function usePageLinks(): Link[] {
  const { t, language } = useLanguage()
  const home = useHomePrefix()
  return [
    { href: `${home}#why`, label: t.nav.why },
    { href: `${home}#products`, label: t.nav.work },
    { href: `${home}#services`, label: t.nav.services },
    { href: pricingPath(language), label: t.nav.packages },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ]
}

// Empty on the home page itself, so its links only scroll.
export function useHomePrefix(): string {
  const { language } = useLanguage()
  const { service, isPricing } = usePageHandle()
  return service || isPricing ? homePath(language) : ''
}
