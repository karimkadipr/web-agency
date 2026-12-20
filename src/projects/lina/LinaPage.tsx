import { useState, type FormEvent, type ReactNode } from 'react'
import { site } from '../../config'
import { whatsappLink } from '../../lib/whatsapp'
import { newTabProps } from '../../shared/format'
import { phoneLink } from '../../shared/links'
import { useBrowserValue } from '../../shared/useBrowserValue'
import { BrandFrame } from '../shared/BrandFrame'
import { useCopy, useDinars } from '../shared/copy'
import { Frame } from '../shared/Frame'
import { LayerCake, PastryPlate, StampBadge, StreetMap } from './art'
import { copy, type LinaCopy } from './content'
import { colors } from './palette'
import { cakeSizes, categories, menu, openingHours, type CategoryId, type MenuItem } from './menu'

type DishId = keyof LinaCopy['menu']['dishes']
type Basket = Record<string, number>

// Maison Lina: a pastry shop's menu with prices, a basket sent on WhatsApp, and custom cakes
// (Monte and Corgi menus, sweetgreen's category tabs on Mobbin).
export default function LinaPage() {
  const [basket, setBasket] = useState<Basket>({})

  function addToBasket(id: string) {
    setBasket((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  }

  return (
    <BrandFrame
      display={{ latin: 'Fraunces', arabic: 'Reem Kufi' }}
      body={{ latin: 'Inter', arabic: 'IBM Plex Sans Arabic' }}
      background={colors.cream}
      ink={colors.ink}
    >
      <Nav />
      <main>
        <Hero />
        <Menu onAdd={addToBasket} />
        <CustomCake />
        <Visit />
      </main>
      <Footer />
      <BasketBar basket={basket} onClear={() => setBasket({})} />
    </BrandFrame>
  )
}

function Nav() {
  const text = useCopy(copy)
  const links = [
    { href: '#menu', label: text.nav.menu },
    { href: '#custom', label: text.nav.cakes },
    { href: '#visit', label: text.nav.visit },
  ]

  return (
    <header className="sticky top-0 z-20 backdrop-blur" style={{ background: `${colors.cream}e8` }}>
      <Frame className="flex h-16 items-center justify-between gap-6 border-b border-[#3a1d12]/15">
        <a href="#top" dir="ltr" className="font-[Fraunces] text-2xl italic" style={{ color: colors.terracotta }}>
          Maison Lina
        </a>
        <nav className="hidden gap-8 text-[15px] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="hover:underline underline-offset-4">
              {link.label}
            </a>
          ))}
        </nav>
        <a href={whatsappLink()} {...newTabProps} className="rounded-full px-5 py-2.5 text-sm font-semibold" style={{ background: colors.terracotta, color: colors.cream }}>
          {text.nav.whatsapp}
        </a>
      </Frame>
    </header>
  )
}

function Hero() {
  const text = useCopy(copy)

  return (
    <section id="top">
      <Frame className="grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_1fr] lg:py-20">
        <div>
          <p className="text-sm font-medium tracking-wide uppercase" style={{ color: colors.terracotta }}>{text.hero.eyebrow}</p>
          <h1 className="font-brand mt-5 text-[clamp(3rem,7vw,6rem)] leading-[0.92] font-medium tracking-[-0.03em] rtl:leading-[1.2] rtl:tracking-normal">
            {text.hero.title}
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed opacity-80">{text.hero.lead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#menu" className="rounded-full px-6 py-3.5 font-semibold" style={{ background: colors.ink, color: colors.cream }}>
              {text.hero.primary}
            </a>
            <a href={whatsappLink()} {...newTabProps} className="rounded-full border px-6 py-3.5 font-semibold" style={{ borderColor: colors.ink }}>
              {text.hero.secondary}
            </a>
          </div>
        </div>
        <HeroWindows badge={text.hero.badge} />
      </Frame>
    </section>
  )
}

// Two arched shop windows, one with the day's cake, one with pastries.
function HeroWindows({ badge }: { badge: string }) {
  return (
    <div className="relative grid grid-cols-[1.4fr_1fr] items-end gap-4">
      <div className="grid aspect-[3/4] place-items-center rounded-t-full px-6" style={{ background: colors.terracotta }}>
        <LayerCake className="mt-16 w-full" />
      </div>
      <div className="grid aspect-[3/5] place-items-center rounded-t-full px-3" style={{ background: colors.blush }}>
        <PastryPlate className="mt-10 w-full" />
      </div>
      <div className="absolute -top-4 end-[34%]">
        <StampBadge text={badge} />
      </div>
    </div>
  )
}

function Menu({ onAdd }: { onAdd: (id: string) => void }) {
  const text = useCopy(copy)
  const [category, setCategory] = useState<CategoryId>('traditional')
  const items = menu.filter((item) => item.category === category)

  return (
    <section id="menu" className="scroll-mt-16" style={{ background: colors.blush }}>
      <Frame className="py-20 sm:py-28">
        <SectionTitle eyebrow={text.menu.eyebrow} title={text.menu.title} lead={text.menu.lead} />
        <CategoryTabs selected={category} onSelect={setCategory} />
        <ul className="mt-10 grid gap-x-14 md:grid-cols-2">
          {items.map((item) => (
            <MenuLine key={item.id} item={item} onAdd={() => onAdd(item.id)} />
          ))}
        </ul>
      </Frame>
    </section>
  )
}

function CategoryTabs({ selected, onSelect }: { selected: CategoryId; onSelect: (category: CategoryId) => void }) {
  const text = useCopy(copy)

  return (
    <div role="tablist" className="mt-10 flex gap-6 overflow-x-auto border-b pb-px" style={{ borderColor: `${colors.ink}22` }}>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={selected === category}
          onClick={() => onSelect(category)}
          className="font-brand -mb-px shrink-0 border-b-2 border-transparent pb-3 text-xl whitespace-nowrap opacity-45 transition aria-selected:opacity-100 sm:text-2xl"
          style={selected === category ? { borderColor: colors.terracotta, color: colors.terracotta } : undefined}
        >
          {text.menu.categories[category]}
        </button>
      ))}
    </div>
  )
}

// One line of the menu, the price joined to the name by a dotted leader.
function MenuLine({ item, onAdd }: { item: MenuItem; onAdd: () => void }) {
  const text = useCopy(copy)
  const dinars = useDinars()
  const dish = text.menu.dishes[item.id as DishId]

  return (
    <li className="flex items-start gap-4 border-b py-5" style={{ borderColor: `${colors.ink}1a` }}>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-3">
          <h3 className="font-brand text-xl">{dish.name}</h3>
          <span aria-hidden="true" className="min-w-6 flex-1 translate-y-[-4px] border-b-2 border-dotted" style={{ borderColor: `${colors.ink}40` }} />
          <p className="font-semibold whitespace-nowrap tabular-nums" style={{ color: colors.terracotta }}>
            {dinars(item.price)} <span className="text-xs font-normal opacity-70" style={{ color: colors.ink }}>{text.menu.units[item.unit]}</span>
          </p>
        </div>
        <p className="mt-1 text-[15px] opacity-70">{dish.note}</p>
      </div>
      <button
        type="button"
        onClick={onAdd}
        aria-label={`${text.menu.add} : ${dish.name}`}
        className="grid size-9 shrink-0 place-items-center rounded-full text-xl transition hover:scale-110"
        style={{ background: colors.ink, color: colors.cream }}
      >
        +
      </button>
    </li>
  )
}

// Appears once something is in the basket; sends the whole order as one WhatsApp message.
function BasketBar({ basket, onClear }: { basket: Basket; onClear: () => void }) {
  const text = useCopy(copy)
  const dinars = useDinars()
  const lines = basketLines(basket, text)
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const total = lines.reduce((sum, line) => sum + line.quantity * line.price, 0)

  if (count === 0) return null

  const message = [text.basket.greeting, ...lines.map((line) => `• ${line.quantity} × ${line.name}`), `${text.basket.total} : ${dinars(total)}`].join('\n')

  return (
    <div className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-2xl rounded-3xl p-3 shadow-[0_18px_50px_rgba(58,29,18,0.35)] sm:p-4" style={{ background: colors.ink, color: colors.cream }} role="region" aria-label={text.basket.label}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1 ps-2">
          <p className="text-xs opacity-60">{text.basket.label} · {text.basket.items(count)}</p>
          <p className="truncate text-sm">{lines.map((line) => `${line.quantity} × ${line.name}`).join(', ')}</p>
        </div>
        <button type="button" onClick={onClear} className="px-2 text-sm underline opacity-60 hover:opacity-100">{text.basket.clear}</button>
        <a href={whatsappLink(message)} {...newTabProps} className="shrink-0 rounded-full px-4 py-3 text-sm font-semibold" style={{ background: colors.butter, color: colors.ink }}>
          {text.basket.send} · {dinars(total)}
        </a>
      </div>
    </div>
  )
}

function basketLines(basket: Basket, text: LinaCopy) {
  return menu
    .filter((item) => basket[item.id])
    .map((item) => ({ name: text.menu.dishes[item.id as DishId].name, quantity: basket[item.id], price: item.price }))
}

function CustomCake() {
  const text = useCopy(copy)
  const dinars = useDinars()
  const [sizeIndex, setSizeIndex] = useState(1)
  const earliestDate = useBrowserValue(() => dateInDays(2))

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = cakeRequestMessage(new FormData(event.currentTarget), text, `${text.custom.servings(cakeSizes[sizeIndex].servings)}`)
    window.open(whatsappLink(message), '_blank', 'noopener')
  }

  return (
    <section id="custom" className="scroll-mt-16">
      <Frame className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionTitle eyebrow={text.custom.eyebrow} title={text.custom.title} lead={text.custom.lead} />
          <div className="mt-10 hidden aspect-[5/4] place-items-center rounded-[2rem] lg:grid" style={{ background: colors.butter }}>
            <LayerCake className="w-3/4" />
          </div>
        </div>
        <form onSubmit={submit} className="self-start rounded-[2rem] border p-6 sm:p-8" style={{ borderColor: `${colors.ink}26`, background: '#fffaf2' }}>
          <ChipGroup name="occasion" legend={text.custom.occasion} options={text.custom.occasions} />
          <fieldset className="mt-7">
            <legend className="mb-3 text-sm font-semibold">{text.custom.size}</legend>
            <div className="grid grid-cols-4 gap-2">
              {cakeSizes.map((size, index) => (
                <label key={size.servings} className="cursor-pointer rounded-2xl border px-2 py-3 text-center text-sm transition" style={sizeIndex === index ? { background: colors.ink, color: colors.cream, borderColor: colors.ink } : { borderColor: `${colors.ink}26` }}>
                  <input type="radio" name="size" className="sr-only" checked={sizeIndex === index} onChange={() => setSizeIndex(index)} />
                  {text.custom.servings(size.servings)}
                </label>
              ))}
            </div>
          </fieldset>
          <ChipGroup name="flavour" legend={text.custom.flavour} options={text.custom.flavours} />
          <div className="mt-7 grid gap-4 sm:grid-cols-[1.4fr_1fr]">
            <Field label={text.custom.message}>
              <input name="message" maxLength={40} placeholder={text.custom.messagePlaceholder} className={inputClass} />
            </Field>
            <Field label={text.custom.date}>
              <input name="date" type="date" required min={earliestDate ?? undefined} className={inputClass} />
            </Field>
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t pt-6" style={{ borderColor: `${colors.ink}1a` }}>
            <p>
              <span className="block text-sm opacity-70">{text.custom.estimate}</span>
              <span className="font-brand text-4xl" style={{ color: colors.terracotta }}>{dinars(cakeSizes[sizeIndex].price)}</span>
            </p>
            <button type="submit" className="rounded-full px-6 py-3.5 font-semibold" style={{ background: colors.terracotta, color: colors.cream }}>
              {text.custom.submit}
            </button>
          </div>
        </form>
      </Frame>
    </section>
  )
}

function cakeRequestMessage(form: FormData, text: LinaCopy, servings: string): string {
  const lines = [
    text.custom.greeting,
    `${text.custom.occasion} : ${form.get('occasion')}`,
    `${text.custom.size} : ${servings}`,
    `${text.custom.flavour} : ${form.get('flavour')}`,
    `${text.custom.date} : ${form.get('date')}`,
  ]
  const writing = String(form.get('message') ?? '').trim()
  return [...lines, ...(writing ? [`${text.custom.message} : « ${writing} »`] : [])].join('\n')
}

function dateInDays(days: number): string {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date.toISOString().slice(0, 10)
}

function ChipGroup({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return (
    <fieldset className="mt-7 first:mt-0">
      <legend className="mb-3 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, index) => (
          <label key={option} className="cursor-pointer rounded-full border px-4 py-2 text-sm transition has-checked:border-[#b8432b] has-checked:bg-[#b8432b] has-checked:text-[#f7f0e4]" style={{ borderColor: `${colors.ink}26` }}>
            <input type="radio" name={name} value={option} defaultChecked={index === 0} className="sr-only" />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  )
}

const inputClass = 'h-12 w-full rounded-xl border border-[#3a1d12]/20 bg-white px-3.5 outline-none focus:border-[#b8432b]'

function Visit() {
  const text = useCopy(copy)
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(text.visit.address)}`

  return (
    <section id="visit" className="scroll-mt-16" style={{ background: colors.ink, color: colors.cream }}>
      <Frame className="grid gap-12 py-20 sm:py-28 lg:grid-cols-2">
        <div>
          <p className="text-sm font-medium tracking-wide uppercase" style={{ color: colors.butter }}>{text.visit.eyebrow}</p>
          <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-none rtl:leading-tight">{text.visit.title}</h2>
          <p className="mt-6 text-lg opacity-85">{text.visit.address}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={mapsHref} {...newTabProps} className="rounded-full px-5 py-3 text-sm font-semibold" style={{ background: colors.butter, color: colors.ink }}>
              {text.visit.directions}
            </a>
            <a href={phoneLink()} dir="ltr" className="rounded-full border border-white/30 px-5 py-3 text-sm">
              {site.phoneDisplay}
            </a>
          </div>
          <OpeningHours />
        </div>
        <div className="overflow-hidden rounded-[2rem]">
          <StreetMap className="h-full min-h-72 w-full" />
        </div>
      </Frame>
    </section>
  )
}

// The week's hours, today's line highlighted.
function OpeningHours() {
  const text = useCopy(copy)
  const today = useBrowserValue(() => new Date().getDay())

  return (
    <div className="mt-10">
      <h3 className="text-sm font-semibold tracking-wide uppercase opacity-60">{text.visit.hours}</h3>
      <dl className="mt-3 max-w-sm">
        {openingHours.map(([opens, closes], day) => (
          <div key={day} className="flex justify-between border-b border-white/10 py-2.5 text-[15px]" style={day === today ? { color: colors.butter, fontWeight: 600 } : undefined}>
            <dt>
              {text.visit.days[day]}
              {day === today && <span className="ms-2 text-xs">· {text.visit.today}</span>}
            </dt>
            <dd dir="ltr" className="tabular-nums">{opens} – {closes}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function SectionTitle({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-medium tracking-wide uppercase" style={{ color: colors.terracotta }}>{eyebrow}</p>
      <h2 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4rem)] leading-[0.98] tracking-[-0.02em] rtl:leading-tight rtl:tracking-normal">{title}</h2>
      <p className="mt-4 text-lg opacity-75">{lead}</p>
    </div>
  )
}

function Footer() {
  const text = useCopy(copy)

  return (
    <footer style={{ background: colors.terracotta, color: colors.cream }}>
      <Frame className="flex flex-col items-start justify-between gap-6 pt-14 pb-28 sm:flex-row sm:items-end">
        <div>
          <p dir="ltr" className="font-[Fraunces] text-6xl italic">Maison Lina</p>
          <p className="mt-3 opacity-80">{text.footer.tagline}</p>
        </div>
        <p className="text-sm opacity-70">{text.footer.rights}</p>
      </Frame>
    </footer>
  )
}
