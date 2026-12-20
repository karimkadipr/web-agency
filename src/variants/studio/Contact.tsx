import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { ContactFields } from '../../shared/ContactFields'
import { emailLink, phoneLink } from '../../shared/links'
import { Container, WhatsAppIcon } from '../../shared/ui'
import { useContactForm } from '../../shared/useContactForm'
import { MonoLabel } from './ui'

// One large dark panel with the red disc behind it, as on metic.'s "Tell me about your project".
export function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-7 sm:p-12">
          <div aria-hidden="true" className="absolute -end-32 -top-32 size-[28rem] rounded-full bg-accent sm:size-[34rem]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <MonoLabel>[ 05 ] {t.nav.contact}</MonoLabel>
              <h2 className="mt-5 font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.92] font-medium tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">
                {t.contact.title}
              </h2>
              <p className="mt-6 max-w-md text-lg text-muted">{t.contact.lead}</p>
              <DirectContacts />
            </div>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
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
    <dl className="mt-12 divide-y divide-line border-y border-line">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-4 py-3">
          <dt>
            <MonoLabel>{row.label}</MonoLabel>
          </dt>
          <dd className="text-sm">
            {row.href ? (
              <a href={row.href} dir="ltr" className="hover:text-accent">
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
  label: 'font-mono text-[11px] tracking-[0.12em] text-muted uppercase rtl:tracking-normal',
  input: 'mt-2 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base outline-none transition-colors placeholder:text-ink/30 focus:border-accent',
}

function ContactForm() {
  const { t } = useLanguage()
  const form = useContactForm()

  return (
    <form onSubmit={form.submit} className="rounded-2xl border border-line bg-paper/85 p-6 backdrop-blur-xl sm:p-8">
      <div className="grid gap-5">
        <ContactFields form={form} classes={fieldClasses} />
      </div>
      <button
        type="submit"
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 font-medium text-white transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <WhatsAppIcon />
        {t.contact.form.submit}
      </button>
    </form>
  )
}
