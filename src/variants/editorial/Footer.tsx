import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { useContactLinks, useSectionLinks, type Link } from '../../shared/links'
import { Container } from '../../shared/ui'
import { useCurrentYear } from '../../shared/year'
import { Wordmark } from './Nav'

export function Footer() {
  const { t } = useLanguage()
  const year = useCurrentYear()

  return (
    <footer className="border-t border-line pt-16 pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Wordmark className="text-[clamp(3.5rem,10vw,7.5rem)]" />
            <p className="mt-4 max-w-sm text-muted">{t.footer.tagline}</p>
          </div>
          <FooterColumn title={t.footer.pages} links={useSectionLinks()} />
          <FooterColumn title={t.footer.contact} links={useContactLinks()} />
        </div>
        <p className="mt-16 text-sm text-muted">
          © {year} {site.brand}. {t.footer.rights}
        </p>
      </Container>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="text-muted hover:text-ink">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
