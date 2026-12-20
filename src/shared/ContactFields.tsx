import { useLanguage } from '../i18n/language'
import type { useContactForm } from './useContactForm'

type FieldClasses = { label: string; input: string }

// The three contact fields. Each variant passes its own classes for the label and the input.
export function ContactFields({ form, classes }: { form: ReturnType<typeof useContactForm>; classes: FieldClasses }) {
  const { t } = useLanguage()
  const { values, update } = form

  return (
    <>
      <Field label={t.contact.form.name} value={values.name} onChange={update('name')} autoComplete="name" required classes={classes} />
      <Field
        label={t.contact.form.business}
        placeholder={t.contact.form.businessPlaceholder}
        value={values.business}
        onChange={update('business')}
        classes={classes}
      />
      <Field
        label={t.contact.form.message}
        placeholder={t.contact.form.messagePlaceholder}
        value={values.message}
        onChange={update('message')}
        multiline
        required
        classes={classes}
      />
    </>
  )
}

type FieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  classes: FieldClasses
  placeholder?: string
  autoComplete?: string
  multiline?: boolean
  required?: boolean
}

function Field({ label, value, onChange, classes, placeholder, autoComplete, multiline = false, required = false }: FieldProps) {
  const inputProps = {
    value,
    placeholder,
    required,
    onChange: (event: { target: { value: string } }) => onChange(event.target.value),
  }

  return (
    <label className="block">
      <span className={classes.label}>{label}</span>
      {multiline ? (
        <textarea rows={4} {...inputProps} className={`${classes.input} resize-none`} />
      ) : (
        <input type="text" autoComplete={autoComplete} {...inputProps} className={classes.input} />
      )}
    </label>
  )
}
