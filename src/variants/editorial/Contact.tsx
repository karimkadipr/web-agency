import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { ContactFields } from '../../shared/ContactFields'
import { emailLink, phoneLink } from '../../shared/links'
import { WhatsAppIcon } from '../../shared/ui'
import { useContactForm } from '../../shared/useContactForm'
import { Section } from './ui'

export function Contact() {
  const { t } = useLanguage()

  return (
    <Section id="contact" className="border-t border-line">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-[0.95] rtl:leading-tight">{t.contact.title}</h2>
          <p className="mt-6 max-w-md text-lg text-muted">{t.contact.lead}</p>
          <DirectContacts />
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}

function DirectContacts() {
  const { t } = useLanguage()
  const rows = [
    { label: t.contact.whatsapp, value: site.phoneDisplay, href: whatsappLink() },
    { label: t.contact.phone, value: site.phoneDisplay, href: phoneLink() },
    { label: t.contact.email, value: site.email, href: emailLink() },
    { label: t.contact.city, value: t.contact.cityName },
  ]

  return (
    <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6">
      <p className="col-span-2 text-sm font-semibold">{t.contact.direct}</p>
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="text-xs tracking-wide text-muted uppercase rtl:normal-case">{row.label}</dt>
          <dd className="mt-1">
            {row.href ? (
              <a href={row.href} dir="ltr" className="underline decoration-line underline-offset-4 hover:decoration-ink">
                {row.value}
              </a>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  )
}

const fieldClasses = {
  label: 'text-sm text-muted',
  input: 'mt-2 w-full border-b border-line bg-transparent py-2 text-lg outline-none transition-colors placeholder:text-ink/35 focus:border-ink',
}

function ContactForm() {
  const { t } = useLanguage()
  const form = useContactForm()

  return (
    <form onSubmit={form.submit} className="rounded-3xl bg-card p-7 sm:p-10">
      <div className="grid gap-6">
        <ContactFields form={form} classes={fieldClasses} />
      </div>
      <button
        type="submit"
        className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-6 font-medium text-paper hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <WhatsAppIcon />
        {t.contact.form.submit}
      </button>
    </form>
  )
}
