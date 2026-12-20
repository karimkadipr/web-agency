import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { LanguageSwitcher } from '../../shared/LanguageSwitcher'
import { useSectionLinks } from '../../shared/links'
import { WhatsAppIcon } from '../../shared/ui'
import { newTabProps } from '../../shared/format'

// Logo left, the links in a floating pill in the middle, language and WhatsApp right.
export function Nav() {
  const { t } = useLanguage()
  const links = useSectionLinks()

  return (
    <header className="sticky top-0 z-20 bg-paper/70 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Wordmark />
        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-line bg-card/80 p-1 text-sm md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="rounded-full px-4 py-2 text-ink/70 transition-colors hover:bg-ink/8 hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <LanguageSwitcher classes={switcherClasses} />
          <a
            href={whatsappLink()}
            {...newTabProps}
            aria-label={t.nav.whatsapp}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper shadow-[0_0_24px_-4px_rgba(242,240,234,0.45)] hover:bg-white"
          >
            <WhatsAppIcon className="size-4" />
            <span className="hidden sm:inline">{t.nav.whatsapp}</span>
          </a>
        </div>
      </div>
    </header>
  )
}

const switcherClasses = {
  group: 'flex font-mono text-[12px]',
  link: 'inline-flex items-center justify-center h-9 min-w-8 rounded-full px-2 text-muted transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-6',
}

export function Wordmark({ className = 'text-xl' }: { className?: string }) {
  return (
    <a href="#top" dir="ltr" className={`flex items-baseline gap-1.5 font-semibold tracking-[-0.04em] ${className}`} style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
      {site.brand}
      <span className="font-mono text-[0.5em] font-normal tracking-normal text-accent">[DZ]</span>
    </a>
  )
}
