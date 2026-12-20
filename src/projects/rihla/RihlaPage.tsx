import { useState } from 'react'
import { whatsappLink } from '../../lib/whatsapp'
import { newTabProps } from '../../shared/format'
import { BrandFrame } from '../shared/BrandFrame'
import { useCopy, useDinars, useLongDate } from '../shared/copy'
import { Frame } from '../shared/Frame'
import { TripScene } from './art'
import { copy } from './content'
import { colors } from './palette'
import { destinations, nextDepartures, trips, type Destination, type Trip } from './trips'

// Rihla Voyages: Omra and holiday packages as cards with dates, hotel and price,
// each booked on WhatsApp (KOBU's destination list and cards on Mobbin).
export default function RihlaPage() {
  return (
    <BrandFrame
      display={{ latin: 'DM Serif Display', arabic: 'Amiri' }}
      body={{ latin: 'Inter', arabic: 'IBM Plex Sans Arabic' }}
      background={colors.sand}
      ink={colors.teal}
    >
      <Nav />
      <main>
        <Hero />
        <Offers />
        <AllIncluded />
        <VisaHelp />
        <Reviews />
        <Agency />
      </main>
      <Footer />
    </BrandFrame>
  )
}

function Nav() {
  const text = useCopy(copy)
  const links = [
    { href: '#offers', label: text.nav.offers },
    { href: '#visa', label: text.nav.visa },
    { href: '#agency', label: text.nav.agency },
  ]

  return (
    <header className="sticky top-0 z-20 backdrop-blur" style={{ background: `${colors.sand}eb` }}>
      <Frame className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav className="hidden gap-8 text-[15px] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="opacity-75 hover:opacity-100">{link.label}</a>
          ))}
        </nav>
        <a href={whatsappLink()} {...newTabProps} className="rounded-full px-5 py-2.5 text-sm font-semibold" style={{ background: colors.gold, color: colors.teal }}>
          {text.nav.whatsapp}
        </a>
      </Frame>
    </header>
  )
}

function Logo() {
  return (
    <a href="#top" dir="ltr" className="flex items-baseline gap-1.5">
      <span className="font-[DM_Serif_Display] text-3xl">Rihla</span>
      <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: colors.clay }}>Voyages</span>
    </a>
  )
}

function Hero() {
  const text = useCopy(copy)

  return (
    <section id="top" className="px-3 sm:px-5">
      <div className="mx-auto max-w-[96rem] overflow-hidden rounded-[2rem]" style={{ background: colors.teal, color: colors.sand }}>
        <div className="grid gap-12 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="text-sm tracking-wide" style={{ color: colors.gold }}>{text.hero.eyebrow}</p>
            <h1 className="font-brand mt-5 text-[clamp(3.2rem,7.5vw,7rem)] leading-[0.92] rtl:leading-[1.3]">{text.hero.title}</h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed opacity-80">{text.hero.lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#offers" className="rounded-full px-6 py-3.5 font-semibold" style={{ background: colors.gold, color: colors.teal }}>{text.hero.primary}</a>
              <a href={whatsappLink()} {...newTabProps} className="rounded-full border border-white/30 px-6 py-3.5 font-semibold">{text.hero.secondary}</a>
            </div>
          </div>
          <DepartureBoard />
        </div>
      </div>
    </section>
  )
}

// An airport-style board of the next four departures.
function DepartureBoard() {
  const text = useCopy(copy)
  const shortDate = useLongDate({ day: '2-digit', month: 'short' })

  return (
    <div className="rounded-2xl bg-black/25 p-5 font-[JetBrains_Mono,monospace] text-sm">
      <p className="mb-4 flex items-center gap-2 text-xs tracking-[0.2em] uppercase" style={{ color: colors.gold }}>
        <span className="size-2 animate-pulse rounded-full" style={{ background: colors.gold }} />
        {text.hero.board}
      </p>
      <ul className="divide-y divide-white/10">
        {nextDepartures(4).map((trip) => (
          <li key={trip.id} className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-3 py-3">
            <span className="uppercase opacity-70">{shortDate(trip.departure)}</span>
            <span className="truncate font-[Inter,'IBM_Plex_Sans_Arabic',sans-serif] text-[15px]">{text.offers.trips[trip.id].name}</span>
            <span className="rounded px-2 py-0.5 text-xs" style={trip.seatsLeft <= 6 ? { background: colors.clay } : { background: 'rgba(255,255,255,0.1)' }}>
              {text.hero.seats(trip.seatsLeft)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Offers() {
  const text = useCopy(copy)
  const [destination, setDestination] = useState<Destination | null>(null)
  const shown = destination ? trips.filter((trip) => trip.destination === destination) : trips

  return (
    <section id="offers" className="scroll-mt-16">
      <Frame className="py-20 sm:py-28">
        <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: colors.clay }}>{text.offers.eyebrow}</p>
        <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-none rtl:leading-tight">{text.offers.title}</h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[14rem_1fr]">
          <DestinationList selected={destination} onSelect={setDestination} />
          <div>
            <p className="mb-4 font-[JetBrains_Mono,monospace] text-xs uppercase opacity-60">{text.offers.count(shown.length)}</p>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
              {shown.map((trip) => <TripCard key={trip.id} trip={trip} />)}
            </div>
          </div>
        </div>
      </Frame>
    </section>
  )
}

// A plain list of destinations, the chosen one in full ink, the others faded.
function DestinationList({ selected, onSelect }: { selected: Destination | null; onSelect: (destination: Destination | null) => void }) {
  const text = useCopy(copy)
  const options: { value: Destination | null; label: string }[] = [
    { value: null, label: text.offers.all },
    ...destinations.map((destination) => ({ value: destination, label: text.offers.destinations[destination] })),
  ]

  return (
    <div className="flex gap-x-5 gap-y-1 overflow-x-auto lg:sticky lg:top-24 lg:flex-col lg:self-start">
      {options.map((option) => (
        <button
          key={option.label}
          type="button"
          aria-pressed={selected === option.value}
          onClick={() => onSelect(option.value)}
          className="font-brand shrink-0 text-start text-2xl whitespace-nowrap opacity-35 transition-opacity hover:opacity-70 aria-pressed:opacity-100"
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function TripCard({ trip }: { trip: Trip }) {
  const text = useCopy(copy)
  const dinars = useDinars()
  const longDate = useLongDate()
  const tripText = text.offers.trips[trip.id]
  const message = `${text.offers.message} « ${tripText.name} » (${longDate(trip.departure)}).`

  return (
    <article className="flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <TripScene scene={trip.scene} className="size-full" />
        {trip.isNew && (
          <span className="absolute start-3 top-3 rounded-md border border-white/70 bg-black/35 px-2 py-0.5 font-[JetBrains_Mono,monospace] text-[11px] text-white uppercase backdrop-blur-sm">
            ● {text.offers.isNew}
          </span>
        )}
        {trip.seatsLeft <= 6 && (
          <span className="absolute end-3 bottom-3 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: colors.clay }}>
            {text.offers.seatsLeft(trip.seatsLeft)}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-3">
        <h3 className="font-brand text-2xl">{tripText.name}</h3>
        <p className="shrink-0 text-end text-xs opacity-60">{tripText.place}</p>
      </div>
      <p className="mt-1 font-[JetBrains_Mono,monospace] text-xs opacity-70">
        {text.offers.departure} {longDate(trip.departure)} · {text.offers.nights(trip.nights)}
      </p>
      <p className="mt-2 text-[15px] opacity-80">{tripText.hotel}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {trip.included.map((item) => (
          <li key={item} className="rounded-full px-2.5 py-1 text-xs" style={{ background: colors.mist }}>{text.offers.included[item]}</li>
        ))}
      </ul>
      <div className="mt-5 flex items-end justify-between gap-3 border-t pt-4" style={{ borderColor: `${colors.teal}1f` }}>
        <p>
          <span className="block text-xs opacity-60">{text.offers.from}</span>
          <span className="text-xl font-bold tabular-nums">{dinars(trip.price)}</span> <span className="text-xs opacity-60">{text.offers.perPerson}</span>
        </p>
        <a href={whatsappLink(message)} {...newTabProps} className="rounded-full px-4 py-2.5 text-sm font-semibold" style={{ background: colors.teal, color: colors.sand }}>
          {text.offers.book}
        </a>
      </div>
    </article>
  )
}

function AllIncluded() {
  const text = useCopy(copy)

  return (
    <section style={{ background: colors.gold }}>
      <Frame className="py-20">
        <h2 className="font-brand text-[clamp(2.4rem,5vw,4rem)] leading-none rtl:leading-tight">{text.included.title}</h2>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {text.included.items.map((item, index) => (
            <li key={item.title} className="border-t-2 pt-5" style={{ borderColor: colors.teal }}>
              <span className="font-[JetBrains_Mono,monospace] text-sm">0{index + 1}</span>
              <h3 className="font-brand mt-3 text-2xl">{item.title}</h3>
              <p className="mt-2 opacity-80">{item.text}</p>
            </li>
          ))}
        </ul>
      </Frame>
    </section>
  )
}

function VisaHelp() {
  const text = useCopy(copy)

  return (
    <section id="visa" className="scroll-mt-16">
      <Frame className="grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: colors.clay }}>{text.visa.eyebrow}</p>
          <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-none rtl:leading-tight">{text.visa.title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed opacity-80">{text.visa.lead}</p>
        </div>
        <div className="rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(15,58,51,0.08)] sm:p-8">
          <ol className="space-y-4">
            {text.visa.documents.map((document, index) => (
              <li key={document} className="flex items-start gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold" style={{ background: colors.mist }}>{index + 1}</span>
                <span className="pt-1">{document}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 border-t pt-4 font-[JetBrains_Mono,monospace] text-xs uppercase opacity-70" style={{ borderColor: `${colors.teal}1f` }}>
            {text.visa.delay}
          </p>
        </div>
      </Frame>
    </section>
  )
}

function Reviews() {
  const text = useCopy(copy)

  return (
    <section style={{ background: colors.mist }}>
      <Frame className="py-20 sm:py-28">
        <h2 className="font-brand text-[clamp(2.2rem,4.5vw,3.6rem)] leading-none rtl:leading-tight">{text.reviews.title}</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {text.reviews.items.map((review) => (
            <figure key={review.name} className="flex flex-col rounded-3xl p-7" style={{ background: colors.sand }}>
              <span aria-hidden="true" className="font-brand text-6xl leading-none" style={{ color: colors.gold }}>“</span>
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed">{review.quote}</blockquote>
              <figcaption className="mt-6 text-sm">
                <span className="font-semibold">{review.name}</span> · <span className="opacity-60">{review.trip}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Frame>
    </section>
  )
}

function Agency() {
  const text = useCopy(copy)
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text.agency.address)}`

  return (
    <section id="agency" className="scroll-mt-16">
      <Frame className="grid gap-8 py-20 sm:py-28 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: colors.clay }}>{text.agency.eyebrow}</p>
          <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-none rtl:leading-tight">{text.agency.title}</h2>
        </div>
        <div className="space-y-2 text-lg">
          <p>{text.agency.address}</p>
          <p className="opacity-70">{text.agency.hours}</p>
          <p className="text-sm opacity-60">{text.agency.license}</p>
          <a href={mapsHref} {...newTabProps} className="inline-block pt-3 text-sm font-semibold underline underline-offset-4">{text.agency.directions}</a>
        </div>
      </Frame>
    </section>
  )
}

function Footer() {
  const text = useCopy(copy)

  return (
    <footer style={{ background: colors.teal, color: colors.sand }}>
      <Frame className="flex flex-col justify-between gap-4 py-12 sm:flex-row sm:items-center">
        <p dir="ltr" className="font-[DM_Serif_Display] text-4xl">Rihla <span className="text-base tracking-[0.2em] uppercase" style={{ color: colors.gold }}>Voyages</span></p>
        <p className="opacity-70">{text.footer.tagline}</p>
        <p className="text-sm opacity-50">{text.footer.rights}</p>
      </Frame>
    </footer>
  )
}
