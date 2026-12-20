import { site } from '../config'
import { useLanguage } from '../i18n/language'
import { whatsappLink } from '../lib/whatsapp'

export type Link = { href: string; label: string }

// The page sections every variant links to, in the same order.
export function useSectionLinks(): Link[] {
  const { t } = useLanguage()
  return [
    { href: '#work', label: t.nav.work },
    { href: '#services', label: t.nav.services },
    { href: '#packages', label: t.nav.packages },
    { href: '#contact', label: t.nav.contact },
  ]
}

export function useContactLinks(): Link[] {
  const { t } = useLanguage()
  return [
    { href: whatsappLink(), label: t.contact.whatsapp },
    { href: phoneLink(), label: site.phoneDisplay },
    { href: emailLink(), label: site.email },
  ]
}

export function phoneLink(): string {
  return `tel:+${site.whatsappNumber}`
}

export function emailLink(): string {
  return `mailto:${site.email}`
}
