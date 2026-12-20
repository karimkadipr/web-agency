import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { LanguageSwitcher } from '../../shared/LanguageSwitcher'
import { useSectionLinks } from '../../shared/links'
import { Container, WhatsAppIcon } from '../../shared/ui'
import { newTabProps } from '../../shared/format'

export function Nav() {
  const { t } = useLanguage()
  const links = useSectionLinks()

  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-ink/75 transition-colors hover:text-ink">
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
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper hover:bg-ink/85"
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
  group: 'flex rounded-full border border-line p-0.5 text-[13px]',
  link: 'inline-flex items-center justify-center h-8 min-w-9 rounded-full px-2 text-ink/70 transition-colors hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:text-paper',
}

export function Wordmark({ className = 'text-2xl' }: { className?: string }) {
  return (
    <a href="#top" dir="ltr" className={`leading-none ${className}`} style={{ fontFamily: 'Instrument Serif, serif' }}>
      {site.brand}
      <span className="text-accent">.</span>
    </a>
  )
}
