import { useState, type FormEvent, type ReactNode } from 'react'
import { useLanguage } from '../../i18n/language'
import { whatsappLink } from '../../lib/whatsapp'
import { newTabProps } from '../../shared/format'
import { BrandFrame } from '../shared/BrandFrame'
import { useCopy, useDinars } from '../shared/copy'
import { Frame } from '../shared/Frame'
import { wilayaLabel, wilayas } from '../shared/wilayas'
import { Branch, Bottle, ReviewScene, Tin } from './art'
import { copy, sizePrices } from './content'
import { colors } from './palette'
import { deliveryFee, type DeliveryMode } from './delivery'

// Zitouna: one olive oil, sold from one page. The order form sits next to the product,
// and the visitor pays the courier (Graza, Busy Bee Honey and re_ on Mobbin).
export default function ZitounaPage() {
  return (
    <BrandFrame
      display={{ latin: 'Bricolage Grotesque', arabic: 'Cairo' }}
      body={{ latin: 'Inter', arabic: 'Cairo' }}
      background={colors.cream}
      ink={colors.ink}
    >
      <AnnouncementBar />
      <Nav />
      <main>
        <ProductSection />
        <Story />
        <Facts />
        <Reviews />
        <Questions />
      </main>
      <Footer />
    </BrandFrame>
  )
}

function AnnouncementBar() {
  const text = useCopy(copy)
  const items = [...text.announcement, ...text.announcement]

  return (
    <div className="overflow-hidden text-[13px] font-semibold" style={{ background: colors.lime }}>
      <div className="marquee-track flex w-max gap-10 py-2">
        {items.map((item, index) => (
          <span key={index} aria-hidden={index >= text.announcement.length} className="flex items-center gap-10">
            {item}
            <span aria-hidden="true">✺</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Nav() {
  const text = useCopy(copy)
  const links = [
    { href: '#product', label: text.nav.product },
    { href: '#story', label: text.nav.story },
    { href: '#reviews', label: text.nav.reviews },
    { href: '#questions', label: text.nav.faq },
  ]

  return (
    <header className="sticky top-0 z-20 border-b border-black/10 backdrop-blur" style={{ background: `${colors.cream}e6` }}>
      <Frame className="flex h-16 items-center justify-between gap-6">
        <Wordmark />
        <nav className="hidden gap-7 text-[15px] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="opacity-75 hover:opacity-100">
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#order" className="rounded-full px-5 py-2.5 text-sm font-semibold" style={{ background: colors.olive, color: colors.cream }}>
          {text.nav.order}
        </a>
      </Frame>
    </header>
  )
}

function Wordmark() {
  return (
    <a href="#product" dir="ltr" className="font-brand text-[28px] leading-none font-extrabold tracking-[-0.04em]">
      zitouna<span style={{ color: colors.olive }}>.</span>
    </a>
  )
}

// The product and its order form, side by side: choosing a size updates the total right away.
function ProductSection() {
  const text = useCopy(copy)
  const [sizeIndex, setSizeIndex] = useState(1)
  const [quantity, setQuantity] = useState(1)

  return (
    <section id="product">
      <Frame className="grid gap-10 py-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-14">
        <Gallery />
        <div>
          <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: colors.olive }}>{text.product.eyebrow}</p>
          <h1 className="font-brand mt-3 text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.95] font-extrabold tracking-[-0.04em] rtl:leading-[1.25] rtl:tracking-normal">
            {text.product.title}
          </h1>
          <Rating label={text.product.rating} />
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed opacity-80">{text.product.lead}</p>
          <SizePicker selected={sizeIndex} onSelect={setSizeIndex} />
          <QuantityStepper quantity={quantity} onChange={setQuantity} />
          <OrderForm subtotal={sizePrices[sizeIndex] * quantity} summary={`${quantity} × ${text.product.sizes[sizeIndex]}`} />
          <ProductDetails />
        </div>
      </Frame>
    </section>
  )
}

function Gallery() {
  const text = useCopy(copy)
  const [shown, setShown] = useState(0)
  const shots = [
    { background: colors.lime, art: <Bottle className="h-[82%] w-auto" /> },
    { background: colors.olive, art: <Tin className="h-[78%] w-auto" /> },
    { background: '#e5d8b8', art: <Branch className="h-[80%] w-auto" /> },
  ]

  return (
    <div className="lg:sticky lg:top-24 lg:self-start">
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[2rem]" style={{ background: shots[shown].background }}>
        {shots[shown].art}
        <span className="absolute start-5 top-5 rounded-full px-3 py-1 text-xs font-bold" style={{ background: colors.cream }}>
          {text.product.badge}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {shots.map((shot, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setShown(index)}
            aria-pressed={shown === index}
            aria-label={text.product.gallery[index]}
            className="grid aspect-square place-items-center overflow-hidden rounded-2xl"
            style={{ background: shot.background, outline: shown === index ? `2px solid ${colors.ink}` : 'none', outlineOffset: 3 }}
          >
            <div className="h-full scale-[0.8]">{shot.art}</div>
          </button>
        ))}
      </div>
    </div>
  )
}

function Rating({ label }: { label: string }) {
  return (
    <p className="mt-4 flex items-center gap-2 text-sm">
      <span aria-hidden="true" className="tracking-[0.15em]" style={{ color: colors.olive }}>★★★★★</span>
      <a href="#reviews" className="underline underline-offset-4 opacity-80">{label}</a>
    </p>
  )
}

function SizePicker({ selected, onSelect }: { selected: number; onSelect: (index: number) => void }) {
  const text = useCopy(copy)
  const dinars = useDinars()

  return (
    <fieldset className="mt-8">
      <legend className="text-sm font-semibold">{text.product.size}</legend>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {text.product.sizes.map((size, index) => (
          <label
            key={size}
            className="cursor-pointer rounded-2xl border-2 px-3 py-3 transition"
            style={{ borderColor: selected === index ? colors.ink : 'rgba(0,0,0,0.12)' }}
          >
            <input type="radio" name="size" className="sr-only" checked={selected === index} onChange={() => onSelect(index)} />
            <span className="block text-sm">{size}</span>
            <span className="mt-1 block font-bold">{dinars(sizePrices[index])}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function QuantityStepper({ quantity, onChange }: { quantity: number; onChange: (quantity: number) => void }) {
  const text = useCopy(copy)

  return (
    <div className="mt-5 flex items-center justify-between rounded-2xl border border-black/12 px-4 py-2.5">
      <span className="text-sm font-semibold">{text.product.quantity}</span>
      <div className="flex items-center gap-4">
        <StepButton label={text.product.less} onClick={() => onChange(Math.max(1, quantity - 1))}>−</StepButton>
        <output className="w-6 text-center text-lg font-bold tabular-nums">{quantity}</output>
        <StepButton label={text.product.more} onClick={() => onChange(Math.min(20, quantity + 1))}>+</StepButton>
      </div>
    </div>
  )
}

function StepButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-9 place-items-center rounded-full bg-black/6 text-xl hover:bg-black/12">
      {children}
    </button>
  )
}

// Cash on delivery: wilaya and commune for the courier, and a total that includes delivery.
function OrderForm({ subtotal, summary }: { subtotal: number; summary: string }) {
  const text = useCopy(copy)
  const [wilaya, setWilaya] = useState(0)
  const [mode, setMode] = useState<DeliveryMode>('home')
  const [isSent, setIsSent] = useState(false)
  const shipping = wilaya ? deliveryFee(wilaya, mode) : 0

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSent(true)
  }

  if (isSent) return <OrderConfirmation onReset={() => setIsSent(false)} />

  return (
    <form id="order" onSubmit={submit} className="mt-6 scroll-mt-24 rounded-[1.75rem] p-5 sm:p-6" style={{ background: colors.deep, color: colors.cream }}>
      <h2 className="font-brand text-2xl font-bold">{text.order.title}</h2>
      <p className="mt-1 text-sm opacity-70">{text.order.lead}</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Field label={text.order.name}>
          <input required autoComplete="name" className={inputClass} />
        </Field>
        <Field label={text.order.phone}>
          <input required type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder={text.order.phonePlaceholder} pattern="0[5-7][0-9 ]{8,11}" className={`${inputClass} rtl:text-right`} />
        </Field>
        <WilayaField value={wilaya} onChange={setWilaya} />
        <Field label={text.order.commune}>
          <input required className={inputClass} />
        </Field>
      </div>
      <DeliveryChoice mode={mode} onChange={setMode} />
      <OrderTotal summary={summary} subtotal={subtotal} shipping={shipping} />
      <button type="submit" className="mt-5 h-14 w-full rounded-full text-base font-bold transition hover:brightness-95" style={{ background: colors.lime, color: colors.ink }}>
        {text.order.submit}
      </button>
    </form>
  )
}

function WilayaField({ value, onChange }: { value: number; onChange: (code: number) => void }) {
  const text = useCopy(copy)
  const { language } = useLanguage()

  return (
    <Field label={text.order.wilaya}>
      <select required value={value || ''} onChange={(event) => onChange(Number(event.target.value))} className={inputClass}>
        <option value="" disabled>{text.order.wilayaPlaceholder}</option>
        {wilayas.map((wilaya) => (
          <option key={wilaya.code} value={wilaya.code}>{wilayaLabel(wilaya, language)}</option>
        ))}
      </select>
    </Field>
  )
}

function DeliveryChoice({ mode, onChange }: { mode: DeliveryMode; onChange: (mode: DeliveryMode) => void }) {
  const text = useCopy(copy)
  const options: { value: DeliveryMode; label: string }[] = [
    { value: 'home', label: text.order.home },
    { value: 'desk', label: text.order.desk },
  ]

  return (
    <fieldset className="mt-4">
      <legend className="mb-2 text-[13px] opacity-70">{text.order.delivery}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-white/8 p-1">
        {options.map((option) => (
          <label key={option.value} className="cursor-pointer rounded-full px-3 py-2 text-center text-sm transition has-checked:bg-[#f3eee2] has-checked:font-semibold has-checked:text-[#1e2814]">
            <input type="radio" name="delivery" className="sr-only" checked={mode === option.value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function OrderTotal({ summary, subtotal, shipping }: { summary: string; subtotal: number; shipping: number }) {
  const text = useCopy(copy)
  const dinars = useDinars()

  return (
    <dl className="mt-5 space-y-2 border-t border-white/15 pt-4 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="opacity-70">{text.order.products} <span className="opacity-70">({summary})</span></dt>
        <dd className="tabular-nums">{dinars(subtotal)}</dd>
      </div>
      <div className="flex justify-between gap-4">
        <dt className="opacity-70">{text.order.shipping}</dt>
        <dd className="tabular-nums">{shipping ? dinars(shipping) : <span className="opacity-60">{text.order.shippingPending}</span>}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-4 pt-2">
        <dt className="font-semibold">{text.order.total}</dt>
        <dd className="font-brand text-2xl font-extrabold tabular-nums">{dinars(subtotal + shipping)}</dd>
      </div>
    </dl>
  )
}

function OrderConfirmation({ onReset }: { onReset: () => void }) {
  const text = useCopy(copy)

  return (
    <div id="order" role="status" className="mt-6 scroll-mt-24 rounded-[1.75rem] p-6 sm:p-8" style={{ background: colors.lime }}>
      <p className="grid size-12 place-items-center rounded-full text-2xl" style={{ background: colors.ink, color: colors.lime }} aria-hidden="true">✓</p>
      <h2 className="font-brand mt-4 text-3xl font-extrabold tracking-[-0.03em] rtl:tracking-normal">{text.order.doneTitle}</h2>
      <p className="mt-2 max-w-md opacity-80">{text.order.doneText}</p>
      <button type="button" onClick={onReset} className="mt-5 text-sm font-semibold underline underline-offset-4">{text.order.again}</button>
    </div>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] opacity-70">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'h-12 w-full rounded-xl border border-white/15 bg-white/8 px-3.5 text-[15px] text-[#f3eee2] outline-none placeholder:text-white/35 focus:border-[#d4dd4b] [&>option]:text-[#1e2814]'

function ProductDetails() {
  const text = useCopy(copy)

  return (
    <div className="mt-6 divide-y divide-black/12 border-y border-black/12">
      {text.details.map((detail) => (
        <details key={detail.title} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
            {detail.title}
            <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-2 max-w-lg text-[15px] leading-relaxed opacity-75">{detail.text}</p>
        </details>
      ))}
    </div>
  )
}

function Story() {
  const text = useCopy(copy)

  return (
    <section id="story" className="scroll-mt-16" style={{ background: colors.deep, color: colors.cream }}>
      <Frame className="py-20 sm:py-28">
        <p className="text-sm font-semibold tracking-wide uppercase" style={{ color: colors.lime }}>{text.story.eyebrow}</p>
        <h2 className="font-brand mt-3 max-w-2xl text-[clamp(2.2rem,5vw,4rem)] leading-[0.95] font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">
          {text.story.title}
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3">
          {text.story.steps.map((step, index) => (
            <li key={step.title} className="border-t border-white/20 pt-6">
              <span className="font-brand text-6xl font-extrabold" style={{ color: colors.lime }}>{index + 1}</span>
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed opacity-75">{step.text}</p>
            </li>
          ))}
        </ol>
      </Frame>
    </section>
  )
}

function Facts() {
  const text = useCopy(copy)

  return (
    <section style={{ background: colors.lime }}>
      <Frame className="grid gap-8 py-14 sm:grid-cols-3">
        {text.facts.map((fact) => (
          <div key={fact.value}>
            <p className="font-brand text-[clamp(3rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.05em] rtl:tracking-normal" dir="ltr">
              {fact.value}
            </p>
            <p className="mt-3 max-w-[16rem] text-[15px] font-medium">{fact.label}</p>
          </div>
        ))}
      </Frame>
    </section>
  )
}

function Reviews() {
  const text = useCopy(copy)

  return (
    <section id="reviews" className="scroll-mt-16">
      <Frame className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-brand text-[clamp(2rem,4.5vw,3.5rem)] leading-none font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">
            {text.reviews.title}
          </h2>
          <p className="opacity-70">{text.reviews.lead}</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {text.reviews.items.map((review, index) => (
            <figure key={review.name} className="rounded-3xl bg-white/70 p-3">
              <ReviewScene index={index} />
              <span className="sr-only">{review.photo}</span>
              <blockquote className="px-2 pt-4 text-[15px] leading-relaxed">{review.text}</blockquote>
              <figcaption className="flex items-center justify-between px-2 pt-4 pb-2 text-sm">
                <span className="font-semibold">{review.name}</span>
                <span className="opacity-60">{review.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Frame>
    </section>
  )
}

function Questions() {
  const text = useCopy(copy)

  return (
    <section id="questions" className="scroll-mt-16 border-t border-black/10">
      <Frame className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="font-brand text-[clamp(2rem,4.5vw,3.5rem)] leading-none font-extrabold tracking-[-0.04em] rtl:leading-tight rtl:tracking-normal">
          {text.faq.title}
        </h2>
        <div className="divide-y divide-black/12 border-y border-black/12">
          {text.faq.items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                {item.question}
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-black/6 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-xl leading-relaxed opacity-75">{item.answer}</p>
            </details>
          ))}
        </div>
      </Frame>
    </section>
  )
}

function Footer() {
  const text = useCopy(copy)

  return (
    <footer style={{ background: colors.ink, color: colors.cream }}>
      <Frame className="flex flex-col gap-8 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p dir="ltr" className="font-brand text-6xl font-extrabold tracking-[-0.05em]">zitouna<span style={{ color: colors.lime }}>.</span></p>
          <p className="mt-3 max-w-sm opacity-70">{text.footer.tagline}</p>
        </div>
        <div className="flex flex-col items-start gap-3 md:items-end">
          <a href={whatsappLink()} {...newTabProps} className="rounded-full px-5 py-3 text-sm font-bold" style={{ background: colors.lime, color: colors.ink }}>
            {text.footer.whatsapp}
          </a>
          <p className="text-sm opacity-50">{text.footer.rights}</p>
        </div>
      </Frame>
    </footer>
  )
}
