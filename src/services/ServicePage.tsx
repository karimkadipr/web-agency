import { Link } from 'react-router'
import { packageOffers } from '../shared/packages'
import { GalleryScreen } from '../shared/GalleryScreen'
import { ArrowIcon, Container, WhatsAppIcon } from '../shared/ui'
import { findProduct } from '../data/products'
import { services, serviceStyle, type ServiceId } from '../data/services'
import { useLanguage } from '../i18n/language'
import { whatsappLink } from '../lib/whatsapp'
import { homePath, servicePath, type ServiceLanguage } from '../routing/paths'
import { Contact } from '../variants/bold/Contact'
import { QuestionList } from '../variants/bold/Faq'
import { ExampleCards } from '../variants/bold/Examples'
import { Footer } from '../variants/bold/Footer'
import { Nav } from '../variants/bold/Nav'
import { AllPricesLink, IncludedEverywhere, PriceLine, ProductPriceLink } from '../variants/bold/Packages'
import { ProductCard } from '../variants/bold/Products'
import { candyAt } from '../variants/bold/styles'
import { Asterisk, ButtonLink, Section, SectionHeading } from '../variants/bold/ui'
import { servicesContent, type ServicesContent } from './content'

type ServiceProps = { id: ServiceId }

// One service explained on its own page, for people who search for exactly that.
export function ServicePage({ id }: ServiceProps) {
  return (
    <>
      <Nav />
      <main>
        <Hero id={id} />
        <Features id={id} />
        <Fit id={id} />
        <Examples id={id} />
        <Price id={id} />
        <Questions id={id} />
        <Contact />
        <OtherServices id={id} />
      </main>
      <Footer />
    </>
  )
}

// These pages only exist in the languages that have content, see routes.ts.
function useServicesContent(): ServicesContent {
  const { language } = useLanguage()
  return servicesContent[language as ServiceLanguage]
}

// The service's colour, its name in full, and the example closest to it.
function Hero({ id }: ServiceProps) {
  const content = useServicesContent()
  const text = content.items[id]
  const { surface, mainSite } = serviceStyle(id)

  return (
    <section id="top" className="pt-3">
      <Container className="max-w-7xl">
        <div className={`grid items-center gap-12 overflow-hidden rounded-[2rem] p-6 sm:rounded-[2.5rem] sm:p-12 lg:grid-cols-[1.3fr_1fr] ${surface}`}>
          <div>
            <Breadcrumb />
            <h1 className="mt-8 font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em] text-balance rtl:leading-[1.15] rtl:tracking-normal">
              {text.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg font-medium text-pretty sm:text-xl">{text.lead}</p>
            <AskButton id={id} className="mt-8" />
          </div>
          <div className="mx-auto w-full max-w-lg rotate-2 pb-4">
            <GalleryScreen id={mainSite} isFirstView className="rounded-2xl border-2 border-ink" />
          </div>
        </div>
      </Container>
    </section>
  )
}

function Breadcrumb() {
  const { language, t } = useLanguage()
  const content = useServicesContent()

  return (
    <p className="flex gap-2 text-sm font-bold">
      <Link to={homePath(language)} className="underline underline-offset-4 hover:decoration-2">{content.home}</Link>
      <span aria-hidden="true">/</span>
      <span>{t.nav.services}</span>
    </p>
  )
}

// Opens WhatsApp with the service already named.
function AskButton({ id, className }: ServiceProps & { className?: string }) {
  const { t } = useLanguage()
  const content = useServicesContent()

  return (
    <ButtonLink href={whatsappLink(`${content.message} ${content.items[id].title}.`)} external className={className}>
      <WhatsAppIcon />
      {t.hero.primary}
    </ButtonLink>
  )
}

function Features({ id }: ServiceProps) {
  const content = useServicesContent()

  return (
    <Section id="features">
      <SectionHeading title={content.featuresTitle} />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.items[id].features.map((feature, index) => (
          <li key={feature.title} className="rounded-[2rem] border-2 border-ink bg-card p-6 sm:p-7">
            <span className={`grid size-11 place-items-center rounded-full border-2 border-ink ${candyAt(index)}`}>
              <Asterisk className="size-5" />
            </span>
            <h3 className="mt-5 text-xl font-extrabold">{feature.title}</h3>
            <p className="mt-1.5 text-ink/75">{feature.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

// Three situations in which a visitor recognises themselves.
function Fit({ id }: ServiceProps) {
  const content = useServicesContent()

  return (
    <section className="px-3">
      <div className="rounded-[2rem] bg-ink py-14 text-paper sm:rounded-[2.5rem] sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading title={content.fitTitle} className="" />
          <ul className="space-y-5 text-xl font-semibold sm:text-2xl">
            {content.items[id].fit.map((situation) => (
              <li key={situation} className="flex gap-4">
                <Asterisk className="mt-1 size-6 shrink-0 text-accent" />
                {situation}
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}

// Our own product when the service is one, sites of the gallery otherwise.
function Examples({ id }: ServiceProps) {
  const content = useServicesContent()
  const { price, examples } = serviceStyle(id)

  return (
    <Section id="examples">
      <SectionHeading title={content.examplesTitle} />
      {'product' in price ? <ProductCard product={findProduct(price.product)} isWide /> : <ExampleCards sites={examples} />}
    </Section>
  )
}

function Price({ id }: ServiceProps) {
  const { priceTitle } = useServicesContent()
  const { price } = serviceStyle(id)

  return (
    <Section id="price" className="pt-0 sm:pt-0">
      <SectionHeading title={priceTitle} />
      {'product' in price ? <ProductPriceLink product={findProduct(price.product)} /> : <PackagePrice id={id} packageIndex={price.packageIndex} />}
      <AllPricesLink />
    </Section>
  )
}

function PackagePrice({ id, packageIndex }: ServiceProps & { packageIndex: number }) {
  const { t, language } = useLanguage()
  const offer = packageOffers(t, language)[packageIndex]

  return (
    <>
      <div className={`flex flex-col gap-8 rounded-[2rem] border-2 border-ink p-7 sm:flex-row sm:items-end sm:justify-between sm:p-8 ${serviceStyle(id).surface}`}>
        <PriceLine offer={offer} className="" />
        <AskButton id={id} />
      </div>
      <IncludedEverywhere />
    </>
  )
}

function Questions({ id }: ServiceProps) {
  const content = useServicesContent()

  return (
    <Section id="faq" className="pt-0 sm:pt-0">
      <SectionHeading title={content.questionsTitle} />
      <QuestionList items={content.items[id].questions} />
    </Section>
  )
}

function OtherServices({ id }: ServiceProps) {
  const { language } = useLanguage()
  const content = useServicesContent()

  return (
    <Section id="others" className="pb-0 sm:pb-0">
      <SectionHeading title={content.othersTitle} />
      <div className="grid gap-4 md:grid-cols-2">
        {services.filter((service) => service.id !== id).map((service) => (
          <Link
            key={service.id}
            to={servicePath(language, service.id)}
            className={`flex items-center justify-between gap-6 rounded-[2rem] border-2 border-ink p-7 font-display text-2xl leading-tight font-extrabold tracking-[-0.03em] underline-offset-4 hover:underline sm:text-3xl rtl:tracking-normal ${service.surface}`}
          >
            {content.items[service.id].title}
            <ArrowIcon className="size-7 shrink-0" />
          </Link>
        ))}
      </div>
    </Section>
  )
}
