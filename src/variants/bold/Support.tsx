import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { Container, WhatsAppIcon } from '../../shared/ui'
import { ButtonLink, DisplayTitle } from './ui'

// Life after launch: what we take care of, next to the kind of WhatsApp exchange it looks like.
export function Support() {
  const { t } = useLanguage()

  return (
    <section id="support" className="px-3">
      <div className="rounded-[2rem] bg-accent py-20 sm:rounded-[2.5rem] sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <DisplayTitle>{t.support.title}</DisplayTitle>
            <p className="mt-6 max-w-lg text-lg font-medium text-pretty sm:text-xl">{t.support.lead}</p>
            <SupportList />
            <ButtonLink href={whatsappLink()} external className="mt-10">
              <WhatsAppIcon />
              {t.hero.primary}
            </ButtonLink>
          </div>
          <Conversation />
        </Container>
      </div>
    </section>
  )
}

function SupportList() {
  const { t } = useLanguage()

  return (
    <dl className="mt-10 border-b-2 border-ink">
      {t.support.items.map((item) => (
        <div key={item.title} className="border-t-2 border-ink py-4">
          <dt className="text-lg font-extrabold">{item.title}</dt>
          <dd className="mt-1 font-medium">{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

function Conversation() {
  const { t } = useLanguage()

  return (
    <figure className="rounded-[2rem] border-2 border-ink bg-paper p-5 sm:p-8">
      <figcaption className="text-sm font-bold text-muted">{t.support.chatLabel}</figcaption>
      <ul className="mt-6 flex flex-col gap-3">
        {t.support.chat.map((message) => (
          <li key={message.text} className={`max-w-[85%] rounded-3xl border-2 border-ink px-5 py-3 text-lg ${bubbleStyles[message.from]}`}>
            {message.text}
          </li>
        ))}
      </ul>
    </figure>
  )
}

const bubbleStyles = {
  client: 'self-start rounded-es-md bg-card',
  studio: 'self-end rounded-ee-md bg-lime',
}
