import { useLanguage } from '../../i18n/language'
import { Section, SectionHeading } from './ui'

export function Process() {
  const { t } = useLanguage()

  return (
    <Section className="border-t border-line">
      <SectionHeading title={t.process.title} />
      <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, index) => (
          <li key={step.title} className="border-t border-ink pt-5">
            <span className="font-display text-5xl leading-none text-muted">{index + 1}</span>
            <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
