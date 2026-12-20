import { useState, type ReactNode } from 'react'
import { useLanguage, type Language } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { newTabProps } from '../../shared/format'
import { WhatsAppIcon } from '../../shared/ui'
import { BrandFrame } from '../shared/BrandFrame'
import { useCopy, useDinars } from '../shared/copy'
import { Frame } from '../shared/Frame'
import { wilayaLabel, wilayas } from '../shared/wilayas'
import { Facade } from './art'
import { copy } from './content'
import { colors } from './palette'
import { budgets, filterListings, homeTypes, listingWilayas, type Deal, type Filters, type HomeType, type Listing } from './listings'

const initialFilters: Filters = { deal: 'sale', wilaya: null, type: null, budget: null }

// Bayt Immo: listings filtered by wilaya, type and budget, with a WhatsApp button on every home
// (KOBU's listing cards on Mobbin).
export default function BaytPage() {
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const results = filterListings(filters)

  return (
    <BrandFrame
      display={{ latin: 'Space Grotesk', arabic: 'Noto Kufi Arabic' }}
      body={{ latin: 'Inter', arabic: 'IBM Plex Sans Arabic' }}
      background={colors.paper}
      ink={colors.ink}
    >
      <Nav />
      <main>
        <Hero>
          <SearchPanel filters={filters} onChange={setFilters} resultCount={results.length} />
        </Hero>
        <Listings results={results} onReset={() => setFilters({ ...initialFilters, deal: filters.deal })} />
        <SellWithUs />
        <Numbers />
      </main>
      <Footer />
    </BrandFrame>
  )
}

function Nav() {
  const text = useCopy(copy)
  const links = [
    { href: '#listings', label: text.nav.listings },
    { href: '#sell', label: text.nav.sell },
    { href: '#agency', label: text.nav.agency },
  ]

  return (
    <header className="sticky top-0 z-20 border-b backdrop-blur" style={{ background: `${colors.paper}eb`, borderColor: colors.line }}>
      <Frame className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav className="hidden gap-8 text-[15px] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="opacity-70 hover:opacity-100">{link.label}</a>
          ))}
        </nav>
        <a href={whatsappLink()} {...newTabProps} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ background: colors.blue }}>
          {text.nav.whatsapp}
        </a>
      </Frame>
    </header>
  )
}

function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#top" dir="ltr" className="flex items-center gap-2">
      <span className="grid size-8 place-items-center rounded-md" style={{ background: colors.blue }}>
        <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true">
          <path d="M3 9.5 10 4l7 5.5V17H3Z" fill="none" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="font-[Space_Grotesk] text-xl font-bold tracking-tight" style={{ color: inverted ? colors.paper : colors.ink }}>
        bayt<span style={{ color: colors.blue }}>immo</span>
      </span>
    </a>
  )
}

function Hero({ children }: { children: ReactNode }) {
  const text = useCopy(copy)

  return (
    <section id="top">
      <Frame className="pt-14 pb-10 sm:pt-20">
        <p className="font-[JetBrains_Mono,monospace] text-xs tracking-wider uppercase opacity-60">{text.hero.eyebrow}</p>
        <h1 className="font-brand mt-4 max-w-4xl text-[clamp(2.8rem,7vw,6rem)] leading-[0.95] font-bold tracking-[-0.04em] rtl:leading-[1.35] rtl:tracking-normal">
          {text.hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed opacity-70">{text.hero.lead}</p>
        {children}
      </Frame>
    </section>
  )
}

// Buy or rent, then wilaya, type and budget. Every change filters the list right away.
function SearchPanel({ filters, onChange, resultCount }: { filters: Filters; onChange: (filters: Filters) => void; resultCount: number }) {
  const text = useCopy(copy)

  function update(change: Partial<Filters>) {
    onChange({ ...filters, ...change })
  }

  return (
    <div className="mt-10 rounded-2xl border bg-white p-3 shadow-[0_24px_60px_rgba(22,24,29,0.08)]" style={{ borderColor: colors.line }}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <DealSwitch deal={filters.deal} onChange={(deal) => update({ deal, budget: null })} />
        <div className="grid flex-1 gap-3 sm:grid-cols-3">
          <WilayaSelect value={filters.wilaya} onChange={(wilaya) => update({ wilaya })} />
          <TypeSelect value={filters.type} onChange={(type) => update({ type })} />
          <BudgetSelect deal={filters.deal} value={filters.budget} onChange={(budget) => update({ budget })} />
        </div>
        <a href="#listings" className="grid h-14 place-items-center rounded-xl px-6 font-semibold whitespace-nowrap text-white" style={{ background: colors.ink }}>
          {text.search.results(resultCount)}
        </a>
      </div>
    </div>
  )
}

function DealSwitch({ deal, onChange }: { deal: Deal; onChange: (deal: Deal) => void }) {
  const text = useCopy(copy)
  const deals: Deal[] = ['sale', 'rent']

  return (
    <div className="grid h-14 grid-cols-2 gap-1 rounded-xl p-1 lg:w-56" style={{ background: colors.soft }}>
      {deals.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={deal === option}
          onClick={() => onChange(option)}
          className="rounded-lg text-sm font-semibold transition aria-pressed:bg-white aria-pressed:shadow-sm"
          style={deal === option ? { color: colors.blue } : undefined}
        >
          {text.search.deals[option]}
        </button>
      ))}
    </div>
  )
}

function WilayaSelect({ value, onChange }: { value: number | null; onChange: (wilaya: number | null) => void }) {
  const text = useCopy(copy)
  const { language } = useLanguage()
  const options = wilayas.filter((wilaya) => listingWilayas.includes(wilaya.code))

  return (
    <SelectField label={text.search.wilaya} value={value ?? ''} onChange={(raw) => onChange(raw ? Number(raw) : null)}>
      <option value="">{text.search.anyWilaya}</option>
      {options.map((wilaya) => <option key={wilaya.code} value={wilaya.code}>{wilayaLabel(wilaya, language)}</option>)}
    </SelectField>
  )
}

function TypeSelect({ value, onChange }: { value: HomeType | null; onChange: (type: HomeType | null) => void }) {
  const text = useCopy(copy)

  return (
    <SelectField label={text.search.type} value={value ?? ''} onChange={(raw) => onChange((raw || null) as HomeType | null)}>
      <option value="">{text.search.anyType}</option>
      {homeTypes.map((type) => <option key={type} value={type}>{text.listing.rooms[type]}</option>)}
    </SelectField>
  )
}

function BudgetSelect({ deal, value, onChange }: { deal: Deal; value: number | null; onChange: (budget: number | null) => void }) {
  const text = useCopy(copy)
  const { language } = useLanguage()

  return (
    <SelectField label={text.search.budget} value={value ?? ''} onChange={(raw) => onChange(raw ? Number(raw) : null)}>
      {budgets[deal].map((budget) => (
        <option key={budget ?? 'none'} value={budget ?? ''}>{budget === null ? text.search.noLimit : compactDinars(budget, language)}</option>
      ))}
    </SelectField>
  )
}

// "15 M DA", "60 k DA": short enough for a select.
function compactDinars(amount: number, language: Language): string {
  const locale = language === 'ar' ? 'ar-DZ' : language === 'en' ? 'en-US' : 'fr-FR'
  const number = new Intl.NumberFormat(locale, { notation: 'compact', numberingSystem: 'latn' }).format(amount)
  return `${number} ${language === 'ar' ? 'دج' : 'DA'}`
}

function SelectField({ label, value, onChange, children }: { label: string; value: string | number; onChange: (raw: string) => void; children: ReactNode }) {
  return (
    <label className="block rounded-xl border px-3.5 pt-2 pb-1 focus-within:border-[#2357e8]" style={{ borderColor: colors.line }}>
      <span className="block font-[JetBrains_Mono,monospace] text-[11px] uppercase opacity-55">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-8 w-full bg-transparent text-[15px] font-medium outline-none">
        {children}
      </select>
    </label>
  )
}

function Listings({ results, onReset }: { results: Listing[]; onReset: () => void }) {
  return (
    <section id="listings" className="scroll-mt-20">
      <Frame className="pb-24">
        {results.length ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((listing) => <ListingCard key={listing.ref} listing={listing} />)}
          </div>
        ) : (
          <EmptyResults onReset={onReset} />
        )}
      </Frame>
    </section>
  )
}

function ListingCard({ listing }: { listing: Listing }) {
  const text = useCopy(copy)
  const dinars = useDinars()
  const { language } = useLanguage()
  const district = text.listing.districts[listing.district]
  const wilaya = wilayaName(listing.wilaya, language)
  const seed = Number(listing.ref.slice(-2))

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <Facade type={listing.type} seed={seed} className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
        <div className="absolute start-3 top-3 flex gap-1.5">
          {listing.isExclusive && <Badge background={colors.ink}>{text.listing.exclusive}</Badge>}
          {listing.isNew && <Badge background={colors.blue}>{text.listing.isNew}</Badge>}
        </div>
        <span className="absolute end-3 top-3 rounded-md bg-white/85 px-2 py-1 font-[JetBrains_Mono,monospace] text-[11px] backdrop-blur" dir="ltr">{listing.ref}</span>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight tabular-nums">
        {dinars(listing.price)}
        {listing.deal === 'rent' && <span className="ms-1 text-sm font-normal opacity-60">{text.listing.perMonth}</span>}
      </p>
      <h3 className="mt-1 text-[15px]">
        <span className="font-semibold">{text.listing.rooms[listing.type]}</span> · {district}
        {wilaya !== district && <span className="opacity-60"> · {wilaya}</span>}
      </h3>
      <p className="mt-2 font-[JetBrains_Mono,monospace] text-xs opacity-60">
        <span dir="ltr">{listing.area} m²</span>
        {listing.floor !== null && <> · {text.listing.floor(listing.floor)}</>}
      </p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {listing.features.map((feature) => (
          <li key={feature} className="rounded-md px-2 py-1 text-xs" style={{ background: colors.soft }}>{text.listing.features[feature]}</li>
        ))}
      </ul>
      <a
        href={whatsappLink(text.listing.message(listing.ref))}
        {...newTabProps}
        className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition hover:border-transparent hover:bg-[#2357e8] hover:text-white"
        style={{ borderColor: colors.line }}
      >
        <WhatsAppIcon className="size-4" />
        {text.listing.contact}
      </a>
    </article>
  )
}

function wilayaName(code: number, language: Language): string {
  const wilaya = wilayas.find((item) => item.code === code)
  if (!wilaya) return ''
  return language === 'ar' ? wilaya.ar : wilaya.fr
}

function Badge({ background, children }: { background: string; children: ReactNode }) {
  return <span className="rounded-md px-2 py-1 text-[11px] font-semibold text-white" style={{ background }}>{children}</span>
}

function EmptyResults({ onReset }: { onReset: () => void }) {
  const text = useCopy(copy)

  return (
    <div className="rounded-2xl border border-dashed px-6 py-16 text-center" style={{ borderColor: colors.line }}>
      <p className="font-brand text-3xl font-bold tracking-tight">{text.empty.title}</p>
      <p className="mx-auto mt-3 max-w-lg opacity-70">{text.empty.text}</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onReset} className="rounded-xl border px-5 py-3 text-sm font-semibold" style={{ borderColor: colors.ink }}>{text.empty.reset}</button>
        <a href={whatsappLink(text.empty.message)} {...newTabProps} className="rounded-xl px-5 py-3 text-sm font-semibold text-white" style={{ background: colors.blue }}>{text.empty.alert}</a>
      </div>
    </div>
  )
}

function SellWithUs() {
  const text = useCopy(copy)

  return (
    <section id="sell" className="scroll-mt-20" style={{ background: colors.blue, color: '#fff' }}>
      <Frame className="py-20 sm:py-28">
        <p className="font-[JetBrains_Mono,monospace] text-xs tracking-wider uppercase opacity-70">{text.sell.eyebrow}</p>
        <h2 className="font-brand mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] leading-none font-bold tracking-[-0.03em] rtl:leading-snug rtl:tracking-normal">{text.sell.title}</h2>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/20 md:grid-cols-3">
          {text.sell.steps.map((step, index) => (
            <li key={step.title} className="p-7" style={{ background: colors.blue }}>
              <span className="font-[JetBrains_Mono,monospace] text-sm opacity-70">0{index + 1}</span>
              <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 opacity-80">{step.text}</p>
            </li>
          ))}
        </ol>
        <a href={whatsappLink(text.sell.message)} {...newTabProps} className="mt-10 inline-block rounded-xl bg-white px-6 py-4 font-semibold" style={{ color: colors.blue }}>
          {text.sell.cta}
        </a>
      </Frame>
    </section>
  )
}

function Numbers() {
  const text = useCopy(copy)

  return (
    <section id="agency" className="scroll-mt-20">
      <Frame className="grid gap-10 py-20 sm:grid-cols-3">
        {text.numbers.map((number) => (
          <div key={number.label} className="border-t pt-6" style={{ borderColor: colors.ink }}>
            <p className="font-brand text-[clamp(3rem,6vw,5rem)] leading-none font-bold tracking-[-0.04em] rtl:tracking-normal">{number.value}</p>
            <p className="mt-3 opacity-70">{number.label}</p>
          </div>
        ))}
      </Frame>
    </section>
  )
}

function Footer() {
  const text = useCopy(copy)

  return (
    <footer style={{ background: colors.ink, color: colors.paper }}>
      <Frame className="flex flex-col justify-between gap-4 py-12 sm:flex-row sm:items-center">
        <Logo inverted />
        <p className="opacity-70">{text.footer.tagline}</p>
        <p className="text-sm opacity-50">{text.footer.rights}</p>
      </Frame>
    </footer>
  )
}
