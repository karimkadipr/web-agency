import { useLanguage } from '../../i18n/language'
import { Section, SectionHeading } from './ui'

// Services as one large list of type between hairlines, no icons.
export function Services() {
  const { t } = useLanguage()

  return (
    <Section id="services" className="border-t border-line">
      <SectionHeading title={t.services.title} />
      <ul className="border-b border-line">
        {t.services.items.map((service) => (
          <li key={service.name} className="grid gap-2 border-t border-line py-7 md:grid-cols-[1.3fr_1fr] md:items-baseline md:gap-10">
            <h3 className="font-display text-4xl leading-tight sm:text-5xl">{service.name}</h3>
            <p className="text-muted md:text-lg">{service.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
