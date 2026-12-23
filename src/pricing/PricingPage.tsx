import { Link } from 'react-router'
import { extraPrices } from '../data/packages'
import { useLanguage } from '../i18n/language'
import { homePath } from '../routing/paths'
import { formatPrice } from '../shared/packages'
import { Container } from '../shared/ui'
import { Contact } from '../variants/bold/Contact'
import { QuestionList } from '../variants/bold/Faq'
import { Footer } from '../variants/bold/Footer'
import { Nav } from '../variants/bold/Nav'
import { IncludedEverywhere, OfferCards } from '../variants/bold/Packages'
import { candyAt } from '../variants/bold/styles'
import { Asterisk, DisplayTitle, Section, SectionHeading } from '../variants/bold/ui'
import { RunningCosts } from './RunningCosts'
import { ShopPlans } from './ShopPlans'
import { usePricingContent } from './usePricingContent'

// Every price in one place: the four offers, the two shop plans, what a site costs to run, the extras and the money questions.
export function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <Offers />
        <ShopOffer />
        <RunningCosts />
        <Extras />
        <Questions />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

// The prices come right under the title: that is what people opened the page for.
function Offers() {
  const { language, t } = useLanguage()
  const content = usePricingContent()

  return (
    <section id="top" className="pt-8 pb-14 sm:pt-12 sm:pb-24">
      <Container>
        <p className="flex gap-2 text-sm font-bold">
          <Link to={homePath(language)} className="underline underline-offset-4 hover:decoration-2">{content.home}</Link>
          <span aria-hidden="true">/</span>
          <span>{t.nav.packages}</span>
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-balance rtl:leading-[1.15] rtl:tracking-normal">
          {content.title}
        </h1>
        <p className="mt-5 mb-12 text-lg font-medium sm:text-xl">{content.lead}</p>
        <h2 className="sr-only">{t.packages.title}</h2>
        <OfferCards detailsLabel={content.details} />
        <IncludedEverywhere />
      </Container>
    </section>
  )
}

// Both ways to pay for a shop, then what the shop contains.
function ShopOffer() {
  const { shop } = usePricingContent()

  return (
    <section id="shop" className="px-3">
      <div className="rounded-[2rem] bg-lime py-14 sm:rounded-[2.5rem] sm:py-24">
        <Container>
          <DisplayTitle>{shop.title}</DisplayTitle>
          <p className="mt-5 max-w-2xl text-lg font-medium sm:text-xl">{shop.lead}</p>
          <ShopPlans />
          <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14">
            <OrdersScreenshot />
            <ul className="space-y-4 text-lg font-semibold">
              {shop.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Asterisk className="mt-1 size-5 shrink-0 text-ink" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </section>
  )
}

function OrdersScreenshot() {
  const { shop } = usePricingContent()

  return (
    <figure>
      <img
        src="/shop-orders.webp"
        srcSet="/shop-orders-small.webp 720w, /shop-orders.webp 1200w"
        sizes="(min-width: 1024px) 600px, 90vw"
        alt={shop.screenshot}
        width={1200}
        height={750}
        loading="lazy"
        className="h-auto w-full rounded-2xl border-2 border-ink"
      />
      <figcaption className="mt-3 text-sm font-medium">{shop.caption}</figcaption>
    </figure>
  )
}

function Extras() {
  const { language, t } = useLanguage()
  const { extras } = usePricingContent()

  return (
    <Section id="extras" className="pt-0 sm:pt-0">
      <SectionHeading title={extras.title} lead={extras.lead} />
      <ul className="grid gap-4 md:grid-cols-3">
        {extras.items.map((name, index) => (
          <li key={name} className={`rounded-[2rem] border-2 border-ink p-6 sm:p-7 ${candyAt(index + 1)}`}>
            <h3 className="text-lg font-bold">{name}</h3>
            <p className="mt-3 font-display text-4xl font-extrabold tracking-[-0.04em] rtl:tracking-normal">
              + {formatPrice(extraPrices[index], language)} <span className="text-lg tracking-normal">{t.packages.currency}</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Questions() {
  const content = usePricingContent()

  return (
    <Section id="faq" className="pt-0 sm:pt-0">
      <SectionHeading title={content.questionsTitle} />
      <QuestionList items={content.questions} />
    </Section>
  )
}
