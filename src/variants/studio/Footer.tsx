import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { useContactLinks, useSectionLinks, type Link } from '../../shared/links'
import { Container } from '../../shared/ui'
import { useCurrentYear } from '../../shared/year'
import { MonoLabel } from './ui'

// Mono link columns, then the name set huge and cut off by the bottom edge.
export function Footer() {
  const { t } = useLanguage()
  const year = useCurrentYear()

  return (
    <footer className="overflow-hidden border-t border-line pt-14">
      <Container>
        <div className="grid gap-10 sm:grid-cols-[2fr_1fr_1fr]">
          <p className="max-w-sm text-muted">{t.footer.tagline}</p>
          <FooterColumn title={t.footer.pages} links={useSectionLinks()} />
          <FooterColumn title={t.footer.contact} links={useContactLinks()} />
        </div>
        <div className="mt-14 flex justify-between border-t border-line pt-5">
          <MonoLabel>
            © {year} {site.brand}
          </MonoLabel>
          <MonoLabel>{t.footer.rights}</MonoLabel>
        </div>
      </Container>
      <p
        aria-hidden="true"
        dir="ltr"
        className="mt-6 translate-y-[18%] text-center text-[clamp(4.5rem,21vw,19rem)] leading-[0.8] font-semibold tracking-[-0.07em] text-ink/90 select-none"
        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
      >
        {site.brand}
      </p>
    </footer>
  )
}

function FooterColumn({ title, links }: { title: string; links: Link[] }) {
  return (
    <div>
      <MonoLabel>{title}</MonoLabel>
      <ul className="mt-4 space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="text-ink/80 hover:text-accent">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
