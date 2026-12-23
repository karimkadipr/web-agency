import { Link } from 'react-router'
import { services } from '../../data/services'
import { useLanguage } from '../../i18n/language'
import { hasServicePages, servicePath } from '../../routing/paths'
import { ArrowIcon } from '../../shared/ui'
import { Section, SectionHeading } from './ui'
import { candyAt } from './styles'

// Services in very large type. On hover a candy colour fills the row.
// The first ones lead to their own page, in the languages that have it.
export function Services() {
  const { t } = useLanguage()

  return (
    <Section id="services" className="bg-card">
      <SectionHeading title={t.services.title} />
      <ul className="border-b-2 border-ink">
        {t.services.items.map((service, index) => (
          <li key={service.name} className="group relative border-t-2 border-ink">
            <div aria-hidden="true" className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-300 group-hover:scale-y-100 ${candyAt(index)}`} />
            <div className="relative grid gap-3 px-2 py-6 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-10">
              <h3 className="flex items-center gap-4 font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-none font-extrabold tracking-[-0.045em] rtl:leading-tight rtl:tracking-normal">
                <span aria-hidden="true" className={`size-4 shrink-0 rounded-full border-2 border-ink ${candyAt(index)}`} />
                <ServiceName name={service.name} index={index} />
              </h3>
              <p className="text-ink/75 md:text-lg">{service.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function ServiceName({ name, index }: { name: string; index: number }) {
  const { language } = useLanguage()
  const service = services[index]
  if (!service || !hasServicePages(language)) return name

  return (
    <>
      <Link to={servicePath(language, service.id)} className="after:absolute after:inset-0">{name}</Link>
      <ArrowIcon className="size-[0.55em] shrink-0" />
    </>
  )
}
