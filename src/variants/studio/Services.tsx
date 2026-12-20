import { useLanguage } from '../../i18n/language'
import { ArrowIcon } from '../../shared/ui'
import { twoDigits } from '../../shared/format'
import { MonoLabel, Section, SectionHeading } from './ui'

// Services as an index list: number, name, description, arrow. The row lights up on hover.
export function Services() {
  const { t } = useLanguage()

  return (
    <Section id="services">
      <SectionHeading index={3} label={t.nav.services} title={t.services.title} />
      <ul className="border-b border-line">
        {t.services.items.map((service, index) => (
          <li
            key={service.name}
            className="group grid gap-2 border-t border-line px-2 py-7 transition-colors hover:bg-card md:grid-cols-[4rem_1.2fr_1fr_2rem] md:items-center md:gap-8"
          >
            <MonoLabel className="text-accent">{twoDigits(index + 1)}</MonoLabel>
            <h3 className="font-display text-3xl font-medium tracking-[-0.03em] transition-transform group-hover:translate-x-1 sm:text-4xl rtl:tracking-normal rtl:group-hover:-translate-x-1">
              {service.name}
            </h3>
            <p className="text-muted">{service.text}</p>
            <ArrowIcon className="hidden size-5 text-muted transition-colors group-hover:text-accent md:block" />
          </li>
        ))}
      </ul>
    </Section>
  )
}
