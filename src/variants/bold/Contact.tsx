import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { ContactFields } from '../../shared/ContactFields'
import { emailLink, phoneLink } from '../../shared/links'
import { Container, WhatsAppIcon } from '../../shared/ui'
import { newTabProps } from '../../shared/format'
import { useContactForm } from '../../shared/useContactForm'
import { hardShadow } from './styles'

// A black block with the title huge, contact pills under it and the form on a cream card.
export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="px-3">
      <div className="rounded-[2rem] bg-ink py-20 text-paper sm:rounded-[2.5rem] sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.86] font-extrabold tracking-[-0.055em] rtl:leading-tight rtl:tracking-normal">
              {t.contact.title}
            </h2>
            <p className="mt-6 max-w-md text-lg text-paper/70">{t.contact.lead}</p>
            <ContactPills />
          </div>
          <ContactForm />
        </Container>
      </div>
    </section>
  )
}

function ContactPills() {
  const { t } = useLanguage()
  const pills = [
    { label: t.contact.whatsapp, href: whatsappLink(), external: true },
    { label: site.phoneDisplay, href: phoneLink() },
    { label: site.email, href: emailLink() },
  ]

  return (
    <div className="mt-10">
      <p className="text-sm font-bold text-paper/60">{t.contact.direct}</p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {pills.map((pill) => (
          <li key={pill.href}>
            <a
              href={pill.href}
              dir="ltr"
              {...(pill.external && newTabProps)}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-paper/25 px-5 font-semibold transition-colors hover:border-accent hover:bg-accent hover:text-ink"
            >
              {pill.label}
            </a>
          </li>
        ))}
        <li className="inline-flex min-h-11 items-center px-2 text-paper/60">{t.contact.cityName}</li>
      </ul>
    </div>
  )
}

const fieldClasses = {
  label: 'text-sm font-bold',
  input: 'mt-2 w-full rounded-2xl border-2 border-ink bg-card px-4 py-3 text-base outline-none placeholder:text-ink/35 focus:bg-lime/30',
}

function ContactForm() {
  const { t } = useLanguage()
  const form = useContactForm()

  return (
    <form onSubmit={form.submit} className="rounded-[2rem] bg-paper p-6 text-ink sm:p-9">
      <div className="grid gap-5">
        <ContactFields form={form} classes={fieldClasses} />
      </div>
      <button
        type="submit"
        className={`mt-8 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-accent px-6 font-bold transition hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none rtl:hover:-translate-x-[3px] ${hardShadow}`}
      >
        <WhatsAppIcon />
        {t.contact.form.submit}
      </button>
    </form>
  )
}
