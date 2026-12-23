import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { LanguageSwitcher } from '../../shared/LanguageSwitcher'
import { Container, WhatsAppIcon } from '../../shared/ui'
import { newTabProps } from '../../shared/format'
import { useHomePrefix, usePageLinks } from './links'
import { Asterisk } from './ui'

export function Nav() {
  const { t } = useLanguage()
  const links = usePageLinks()

  return (
    <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-6 text-[15px] font-semibold whitespace-nowrap lg:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="decoration-accent decoration-[3px] underline-offset-6 hover:underline">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher classes={switcherClasses} />
          <a
            href={whatsappLink()}
            {...newTabProps}
            aria-label={t.nav.whatsapp}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-paper transition-colors hover:bg-accent hover:text-ink"
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">{t.nav.whatsapp}</span>
          </a>
        </div>
      </Container>
    </header>
  )
}

const switcherClasses = {
  group: 'flex rounded-full border-2 border-ink p-0.5 text-[13px] font-bold',
  link: 'inline-flex items-center justify-center h-8 min-w-9 rounded-full px-2 transition-colors hover:bg-ink/10 aria-[current=page]:bg-lime',
}

export function Wordmark({ className = 'text-2xl' }: { className?: string }) {
  const home = useHomePrefix()

  return (
    <a href={home || '#top'} dir="ltr" className={`flex w-fit items-center gap-1 font-extrabold tracking-[-0.05em] ${className}`} style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
      {site.brand}
      <Asterisk className="size-[0.7em] text-accent" />
    </a>
  )
}
