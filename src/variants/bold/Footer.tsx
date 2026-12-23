import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { useContactLinks, type Link } from '../../shared/links'
import { Container } from '../../shared/ui'
import { useCurrentYear } from '../../shared/year'
import { usePageLinks } from './links'
import { Wordmark } from './Nav'

export function Footer() {
  const { t } = useLanguage()
  const year = useCurrentYear()

  return (
    <footer className="pt-20 pb-12">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Wordmark className="text-[clamp(3.5rem,11vw,8rem)] leading-none" />
            <p className="mt-4 max-w-sm text-muted">{t.footer.tagline}</p>
          </div>
          <FooterColumn title={t.footer.pages} links={usePageLinks()} />
          <FooterColumn title={t.footer.contact} links={useContactLinks()} />
        </div>
        <p className="mt-16 border-t-2 border-ink pt-5 text-sm font-semibold">
          © {year} {site.brand}. {t.footer.rights}
        </p>
      </Container>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <p className="text-sm font-extrabold">{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
