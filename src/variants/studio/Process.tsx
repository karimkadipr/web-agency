import { useLanguage } from '../../i18n/language'
import { twoDigits } from '../../shared/format'
import { Section, SectionHeading } from './ui'

export function Process() {
  const { t } = useLanguage()

  return (
    <Section>
      <SectionHeading index={2} title={t.process.title} />
      <ol className="grid border-s border-line sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, index) => (
          <li key={step.title} className="border-e border-b border-line p-6 lg:border-b-0">
            <span className="font-display text-7xl leading-none font-medium text-transparent [-webkit-text-stroke:1px_var(--color-muted)]">
              {twoDigits(index + 1)}
            </span>
            <h3 className="mt-8 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-sm text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
