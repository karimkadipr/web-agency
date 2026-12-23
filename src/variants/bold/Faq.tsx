import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { WhatsAppIcon } from '../../shared/ui'
import { Asterisk, ButtonLink, Section, SectionHeading } from './ui'

// The last doubts before getting in touch. Native <details>, so it works without JavaScript.
export function Faq() {
  const { t } = useLanguage()

  return (
    <Section id="faq">
      <div className="grid gap-x-16 lg:grid-cols-[1fr_1.4fr]">
        <div className="mb-12">
          <SectionHeading title={t.faq.title} lead={t.faq.lead} className="mb-8" />
          <ButtonLink href={whatsappLink()} external variant="paper">
            <WhatsAppIcon />
            {t.hero.primary}
          </ButtonLink>
        </div>
        <QuestionList items={t.faq.items} />
      </div>
    </Section>
  )
}

type QuestionText = { question: string; answer: string }

export function QuestionList({ items }: { items: QuestionText[] }) {
  return (
    <div className="border-b-2 border-ink">
      {items.map((item) => (
        <Question key={item.question} {...item} />
      ))}
    </div>
  )
}

function Question({ question, answer }: QuestionText) {
  return (
    <details name="faq" className="group border-t-2 border-ink">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold sm:text-xl [&::-webkit-details-marker]:hidden">
        {question}
        <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-ink bg-card transition group-open:rotate-90 group-open:bg-lime">
          <Asterisk className="size-5" />
        </span>
      </summary>
      <p className="max-w-xl pb-6 text-lg text-pretty text-ink/80">{answer}</p>
    </details>
  )
}
