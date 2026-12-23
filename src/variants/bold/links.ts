import { useLanguage } from '../../i18n/language'
import { usePageHandle } from '../../routing/page'
import { homePath } from '../../routing/paths'
import type { Link } from '../../shared/links'

// The home page's sections, in the order they appear. Service pages have their own questions and contact form.
export function usePageLinks(): Link[] {
  const { t } = useLanguage()
  const home = useHomePrefix()
  return [
    { href: `${home}#why`, label: t.nav.why },
    { href: `${home}#work`, label: t.nav.work },
    { href: `${home}#services`, label: t.nav.services },
    { href: `${home}#packages`, label: t.nav.packages },
    { href: '#faq', label: t.nav.faq },
    { href: '#contact', label: t.nav.contact },
  ]
}

// Empty on the home page itself, so its links only scroll.
export function useHomePrefix(): string {
  const { language } = useLanguage()
  return usePageHandle().service ? homePath(language) : ''
}
