import { useState, type FormEvent } from 'react'
import type { Dictionary } from '../i18n/fr'
import { useLanguage } from '../i18n/language'
import { whatsappLink } from '../lib/whatsapp'

export type ContactFormValues = { name: string; business: string; message: string }

const emptyForm: ContactFormValues = { name: '', business: '', message: '' }

// No server: submitting opens WhatsApp with the message already written.
export function useContactForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState<ContactFormValues>(emptyForm)

  const update = (field: keyof ContactFormValues) => (value: string) =>
    setValues((current) => ({ ...current, [field]: value }))

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    window.open(whatsappLink(composeMessage(values, t)), '_blank', 'noopener,noreferrer')
  }

  return { values, update, submit }
}

function composeMessage(values: ContactFormValues, t: Dictionary): string {
  const lines = [`${t.contact.form.greeting} ${values.name.trim()}.`]
  if (values.business.trim()) lines.push(`${t.contact.form.activity}: ${values.business.trim()}`)
  lines.push('', values.message.trim())
  return lines.join('\n')
}
