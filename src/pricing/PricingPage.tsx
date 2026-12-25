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
import { CustomOffers, IncludedEverywhere, ProductPrices } from '../variants/bold/Packages'
import { candyAt } from '../variants/bold/styles'
import { Section, SectionHeading } from '../variants/bold/ui'
import { RunningCosts } from './RunningCosts'
import { usePricingContent } from './usePricingContent'

// Every price in one place: where our products have theirs, custom projects, what a site costs to run, the extras and the money questions.
export function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <Offers />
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
        <ProductPrices />
        <CustomOffers detailsLabel={content.details} />
        <IncludedEverywhere />
      </Container>
    </section>
  )
}

function Extras() {
  const { language, t } = useLanguage()
  const { extras } = usePricingContent()

  return (
    <Section id="extras" className="pt-0 sm:pt-0">
      <SectionHeading title={extras.title} lead={extras.lead} />
      <ul className="grid gap-4 md:grid-cols-2">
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
