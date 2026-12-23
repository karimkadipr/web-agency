import { useLanguage } from '../../i18n/language'
import { Section, SectionHeading } from './ui'
import { candyAt } from './styles'

// Four steps, four candy colours, one giant number each.
export function Process() {
  const { t } = useLanguage()

  return (
    <Section id="process">
      <SectionHeading title={t.process.title} />
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, index) => (
          <li key={step.title} className={`flex items-center gap-6 rounded-[2rem] border-2 border-ink p-6 sm:block ${candyAt(index)}`}>
            <span className="w-12 shrink-0 font-display text-7xl leading-[0.8] font-extrabold tracking-[-0.06em] sm:text-8xl">{index + 1}</span>
            <div className="sm:mt-10">
              <h3 className="text-2xl font-extrabold">{step.title}</h3>
              <p className="mt-1 text-ink/75">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
