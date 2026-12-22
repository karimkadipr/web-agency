import { useLanguage } from '../../i18n/language'
import type { Link } from '../../shared/links'

// The page's sections, in the order they appear.
export function usePageLinks(): Link[] {
  const { t } = useLanguage()
  return [
    { href: '#why', label: t.nav.why },
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#packages', label: t.nav.packages },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ]
}
