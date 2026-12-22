import { useLanguage } from '../../i18n/language'
import { Section, SectionHeading } from './ui'
import { candyAt } from './styles'

// Four steps, four candy colours, one giant number each.
export function Process() {
  const { t } = useLanguage()

  return (
    <Section id="process">
      <SectionHeading title={t.process.title} lead={t.process.lead} />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, index) => (
          <li key={step.title} className={`flex flex-col rounded-[2rem] border-2 border-ink p-6 ${candyAt(index)}`}>
            <span className="font-display text-8xl leading-[0.8] font-extrabold tracking-[-0.06em]">{index + 1}</span>
            <h3 className="mt-10 text-xl font-bold">{step.title}</h3>
            <p className="mt-2 text-ink/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
