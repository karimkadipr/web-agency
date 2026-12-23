import { site } from '../../config'
import { services } from '../../data/services'
import { useLanguage } from '../../i18n/language'
import { hasServicePages, servicePath } from '../../routing/paths'
import { useContactLinks, type Link } from '../../shared/links'
import { Container } from '../../shared/ui'
import { useCurrentYear } from '../../shared/year'
import { usePageLinks } from './links'
import { Wordmark } from './Nav'

export function Footer() {
  const { t } = useLanguage()
  const year = useCurrentYear()
  const serviceLinks = useServiceLinks()

  return (
    <footer className="pt-20 pb-12">
      <Container>
        <div className="grid gap-12 sm:grid-cols-3">
          <div className="sm:col-span-full">
            <Wordmark className="text-[clamp(3.5rem,11vw,8rem)] leading-none" />
            <p className="mt-4 max-w-sm text-muted">{t.footer.tagline}</p>
          </div>
          <FooterColumn title={t.footer.pages} links={usePageLinks()} />
          {serviceLinks.length > 0 && <FooterColumn title={t.nav.services} links={serviceLinks} />}
          <FooterColumn title={t.footer.contact} links={useContactLinks()} />
        </div>
        <p className="mt-16 border-t-2 border-ink pt-5 text-sm font-semibold">
          © {year} {site.brand}. {t.footer.rights}
        </p>
      </Container>
    </footer>
  )
}

function useServiceLinks(): Link[] {
  const { t, language } = useLanguage()
  if (!hasServicePages(language)) return []
  return services.map((service, index) => ({ href: servicePath(language, service.id), label: t.services.items[index].name }))
}

function FooterColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <p className="text-sm font-extrabold">{title}</p>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="font-medium decoration-accent decoration-2 underline-offset-4 hover:underline">
              {/* Keeps the "+" in front of the phone number in Arabic. */}
              <bdi>{link.label}</bdi>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
