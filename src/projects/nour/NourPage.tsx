import { useState, type FormEvent, type ReactNode } from 'react'
import { site } from '../../config'
import { newTabProps } from '../../shared/format'
import { phoneLink } from '../../shared/links'
import { BrandFrame } from '../shared/BrandFrame'
import { useCopy, useDinars } from '../shared/copy'
import { Frame } from '../shared/Frame'
import { Arcs, CareIcon, Portrait } from './art'
import { carePrices, copy } from './content'
import { colors } from './palette'

// Cabinet Nour: a dentist's page built around one action, the appointment request
// (Ease, Lassie and Swap on Mobbin).
export default function NourPage() {
  return (
    <BrandFrame
      display={{ latin: 'Newsreader', arabic: 'Amiri' }}
      body={{ latin: 'Inter', arabic: 'IBM Plex Sans Arabic' }}
      background={colors.paper}
      ink={colors.green}
    >
      <Nav />
      <main>
        <Hero />
        <Appointment />
        <Care />
        <Doctor />
        <FirstVisit />
        <PracticalInfo />
        <UrgentCall />
      </main>
      <Footer />
    </BrandFrame>
  )
}

function Nav() {
  const text = useCopy(copy)
  const links = [
    { href: '#care', label: text.nav.care },
    { href: '#doctor', label: text.nav.doctor },
    { href: '#info', label: text.nav.info },
  ]

  return (
    <header className="sticky top-0 z-20 backdrop-blur" style={{ background: `${colors.paper}e8` }}>
      <Frame className="flex h-[72px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden gap-8 text-[15px] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="opacity-80 hover:opacity-100">{link.label}</a>
          ))}
        </nav>
        <a href="#appointment" className="rounded-xl px-4 py-2.5 text-sm font-medium" style={{ background: colors.green, color: colors.paper }}>
          {text.nav.book}
        </a>
      </Frame>
    </header>
  )
}

function Logo() {
  return (
    <a href="#top" dir="ltr" className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg" style={{ background: colors.green }}>
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          <path d="M3 17C7 13 11 8 17 3" stroke={colors.mint} strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      </span>
      <span className="font-[Newsreader] text-2xl">Cabinet Nour</span>
    </a>
  )
}

function Hero() {
  const text = useCopy(copy)

  return (
    <section id="top">
      <Frame className="pt-12 pb-16 lg:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <p className="text-sm opacity-70">{text.hero.eyebrow}</p>
            <h1 className="font-brand mt-4 text-[clamp(3rem,6.5vw,5.6rem)] leading-[0.95] tracking-[-0.025em] rtl:leading-[1.25] rtl:tracking-normal">
              {text.hero.title}
            </h1>
          </div>
          <div>
            <p className="text-lg leading-relaxed opacity-80">{text.hero.lead}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#appointment" className="rounded-xl px-5 py-3.5 font-medium" style={{ background: colors.green, color: colors.paper }}>{text.hero.primary}</a>
              <a href="#care" className="rounded-xl border px-5 py-3.5 font-medium" style={{ borderColor: `${colors.green}40` }}>{text.hero.secondary}</a>
            </div>
          </div>
        </div>
        <HeroImages chips={text.hero.chips} />
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[15px]">
          {text.hero.trust.map((item) => (
            <li key={item} className="flex items-center gap-2"><Check />{item}</li>
          ))}
        </ul>
      </Frame>
    </section>
  )
}

// A plain graphic panel beside the portrait, with small facts floating over it.
function HeroImages({ chips }: { chips: string[] }) {
  return (
    <div className="mt-12 grid h-[clamp(18rem,40vw,28rem)] grid-cols-[1fr_2.2fr] gap-4">
      <div className="overflow-hidden rounded-3xl"><Arcs className="size-full" /></div>
      <div className="relative overflow-hidden rounded-3xl">
        <Portrait fit="fit" className="size-full" />
        <ul className="absolute end-4 bottom-4 flex flex-col items-end gap-2">
          {chips.map((chip) => (
            <li key={chip} className="rounded-full px-3.5 py-2 text-sm backdrop-blur" style={{ background: `${colors.green}cc`, color: colors.paper }}>{chip}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Appointment() {
  const text = useCopy(copy)
  const [isSent, setIsSent] = useState(false)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSent(true)
  }

  return (
    <section id="appointment" className="scroll-mt-16" style={{ background: colors.green, color: colors.paper }}>
      <Frame className="grid gap-12 py-20 sm:py-24 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p className="text-sm" style={{ color: colors.mint }}>{text.appointment.eyebrow}</p>
          <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-none rtl:leading-tight">{text.appointment.title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed opacity-80">{text.appointment.lead}</p>
          <p className="mt-8 max-w-md border-s-2 ps-4 text-[15px] opacity-80" style={{ borderColor: colors.mint }}>
            {text.appointment.note}{' '}
            <a href={phoneLink()} dir="ltr" className="whitespace-nowrap underline underline-offset-4">{site.phoneDisplay}</a>
          </p>
        </div>
        {isSent ? <AppointmentSent onReset={() => setIsSent(false)} /> : <AppointmentForm onSubmit={submit} />}
      </Frame>
    </section>
  )
}

// Three fields, and an optional preference for the time of day.
function AppointmentForm({ onSubmit }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  const text = useCopy(copy)

  return (
    <form onSubmit={onSubmit} className="rounded-3xl p-6 sm:p-8" style={{ background: colors.paper, color: colors.green }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={text.appointment.name}>
          <input required autoComplete="name" className={inputClass} />
        </Field>
        <Field label={text.appointment.phone}>
          <input required type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="05 / 06 / 07 …" className={`${inputClass} rtl:text-right`} />
        </Field>
      </div>
      <div className="mt-4">
        <Field label={text.appointment.reason}>
          <select required defaultValue="" className={inputClass}>
            <option value="" disabled>—</option>
            {text.appointment.reasons.map((reason) => <option key={reason}>{reason}</option>)}
          </select>
        </Field>
      </div>
      <fieldset className="mt-5">
        <legend className="mb-2 text-sm opacity-70">{text.appointment.slot}</legend>
        <div className="grid grid-cols-3 gap-2">
          {text.appointment.slots.map((slot, index) => (
            <label key={slot} className="cursor-pointer rounded-xl border border-[#123d2b]/20 py-2.5 text-center text-sm transition has-checked:border-[#123d2b] has-checked:bg-[#bfe3cc]">
              <input type="radio" name="slot" defaultChecked={index === 2} className="sr-only" />
              {slot}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="mt-7 h-13 w-full rounded-xl text-base font-medium" style={{ background: colors.green, color: colors.paper }}>
        {text.appointment.submit}
      </button>
    </form>
  )
}

function AppointmentSent({ onReset }: { onReset: () => void }) {
  const text = useCopy(copy)

  return (
    <div role="status" className="grid content-center rounded-3xl p-8 sm:p-10" style={{ background: colors.mint, color: colors.green }}>
      <span className="grid size-12 place-items-center rounded-full" style={{ background: colors.green, color: colors.mint }}><Check /></span>
      <p className="font-brand mt-5 text-4xl">{text.appointment.doneTitle}</p>
      <p className="mt-2 text-lg opacity-80">{text.appointment.doneText}</p>
      <button type="button" onClick={onReset} className="mt-6 w-fit text-sm underline underline-offset-4">{text.appointment.again}</button>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm opacity-70">{label}</span>
      {children}
    </label>
  )
}

const inputClass = 'h-12 w-full rounded-xl border border-[#123d2b]/20 bg-white px-3.5 outline-none focus:border-[#123d2b]'

function Care() {
  const text = useCopy(copy)

  return (
    <section id="care" className="scroll-mt-16">
      <Frame className="py-20 sm:py-28">
        <SectionHeading eyebrow={text.care.eyebrow} title={text.care.title} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2 lg:grid-cols-3" style={{ background: `${colors.green}22`, borderColor: `${colors.green}22` }}>
          {text.care.items.map((item, index) => (
            <li key={item.name} className="flex flex-col p-7" style={{ background: colors.paper }}>
              <CareIcon index={index} />
              <h3 className="font-brand mt-6 text-2xl">{item.name}</h3>
              <p className="mt-2 flex-1 opacity-75">{item.text}</p>
              <CarePrice price={carePrices[index]} />
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  )
}

function CarePrice({ price }: { price: number | null }) {
  const text = useCopy(copy)
  const dinars = useDinars()

  return (
    <p className="mt-6 text-sm">
      {price === null ? text.care.quote : <>{text.care.from} <strong className="font-semibold">{dinars(price)}</strong></>}
    </p>
  )
}

function Doctor() {
  const text = useCopy(copy)

  return (
    <section id="doctor" className="scroll-mt-16" style={{ background: colors.sand }}>
      <Frame className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-3xl">
          <Portrait background={colors.white} className="size-full" />
        </div>
        <div>
          <p className="text-sm opacity-70">{text.doctor.eyebrow}</p>
          <blockquote className="font-brand mt-4 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.15] rtl:leading-snug">{text.doctor.quote}</blockquote>
          <p className="mt-8 text-lg font-semibold">{text.doctor.name}</p>
          <p className="opacity-70">{text.doctor.role}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {text.doctor.facts.map((fact) => (
              <li key={fact} className="flex gap-2.5 text-[15px]"><Check />{fact}</li>
            ))}
          </ul>
        </div>
      </Frame>
    </section>
  )
}

function FirstVisit() {
  const text = useCopy(copy)

  return (
    <section>
      <Frame className="py-20 sm:py-28">
        <SectionHeading eyebrow={text.visit.eyebrow} title={text.visit.title} />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {text.visit.steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl p-7" style={{ background: index === 1 ? colors.mint : colors.white }}>
              <span className="font-brand text-5xl italic opacity-60">0{index + 1}</span>
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 opacity-75">{step.text}</p>
            </li>
          ))}
        </ol>
      </Frame>
    </section>
  )
}

function PracticalInfo() {
  const text = useCopy(copy)
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text.info.addressText)}`

  return (
    <section id="info" className="scroll-mt-16 border-t" style={{ borderColor: `${colors.green}22` }}>
      <Frame className="grid gap-10 py-20 md:grid-cols-3">
        <InfoBlock title={text.info.address}>
          <p>{text.info.addressText}</p>
          <p className="mt-2 text-[15px] opacity-70">{text.info.access}</p>
          <a href={mapsHref} {...newTabProps} className="mt-4 inline-block text-sm font-medium underline underline-offset-4">{text.info.directions}</a>
        </InfoBlock>
        <InfoBlock title={text.info.hours}>
          <dl>
            {text.info.hoursRows.map((row) => (
              <div key={row.days} className="flex justify-between border-b py-2" style={{ borderColor: `${colors.green}1a` }}>
                <dt>{row.days}</dt>
                <dd dir="ltr" className="tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
        </InfoBlock>
        <InfoBlock title={text.info.phone}>
          <a href={phoneLink()} dir="ltr" className="font-brand text-3xl">{site.phoneDisplay}</a>
        </InfoBlock>
      </Frame>
    </section>
  )
}

function InfoBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-4 text-sm opacity-60">{title}</h3>
      <div className="text-lg">{children}</div>
    </div>
  )
}

function UrgentCall() {
  const text = useCopy(copy)

  return (
    <section style={{ background: colors.mint }}>
      <Frame className="flex flex-col items-center py-24 text-center">
        <h2 className="font-brand max-w-3xl text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] rtl:leading-tight">{text.urgent.title}</h2>
        <a href={phoneLink()} className="mt-9 rounded-full px-7 py-4 font-medium" style={{ background: colors.green, color: colors.paper }}>
          {text.urgent.cta} · <span dir="ltr">{site.phoneDisplay}</span>
        </a>
      </Frame>
    </section>
  )
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm opacity-70">{eyebrow}</p>
      <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.02em] rtl:leading-tight rtl:tracking-normal">{title}</h2>
    </div>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="mt-0.5 size-4 shrink-0">
      <path d="m3 8.5 3 3 7-7" />
    </svg>
  )
}

function Footer() {
  const text = useCopy(copy)

  return (
    <footer style={{ background: colors.green, color: colors.paper }}>
      <Frame className="flex flex-col justify-between gap-4 py-12 sm:flex-row sm:items-center">
        <p dir="ltr" className="font-[Newsreader] text-3xl">Cabinet Nour</p>
        <p className="opacity-70">{text.footer.tagline}</p>
        <p className="text-sm opacity-50">{text.footer.rights}</p>
      </Frame>
    </footer>
  )
}
