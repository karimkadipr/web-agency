import { packagePrices, shopPackage, shopSubscriptionPrice } from '../data/packages'
import { useLanguage } from '../i18n/language'
import { formatPrice } from '../shared/packages'
import { candyAt } from '../variants/bold/styles'
import { Section, SectionHeading } from '../variants/bold/ui'
import { usePricingContent } from './usePricingContent'

// Explains why a finished site still costs something, and how much.
export function RunningCosts() {
  const { runningCosts } = usePricingContent()

  return (
    <Section id="renewal">
      <SectionHeading title={runningCosts.title} lead={runningCosts.lead} />
      <CostReasons />
      <CostTable />
      <p className="mt-6 max-w-3xl text-lg font-medium">{runningCosts.stopping}</p>
    </Section>
  )
}

function CostReasons() {
  const { runningCosts } = usePricingContent()

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {runningCosts.reasons.map(({ title, text }, index) => (
        <li key={title} className={`rounded-[2rem] border-2 border-ink p-6 sm:p-8 ${candyAt(index)}`}>
          <h3 className="text-2xl font-extrabold">{title}</h3>
          <p className="mt-2 text-lg">{text}</p>
        </li>
      ))}
    </ul>
  )
}

function CostTable() {
  const { runningCosts } = usePricingContent()

  return (
    <dl className="mt-10 divide-y-2 divide-ink rounded-[2rem] border-2 border-ink bg-card px-6 sm:px-8">
      {useRunningPrices().map((price, index) => (
        <div key={runningCosts.rows[index].name} className="flex flex-col gap-x-8 gap-y-1 py-5 sm:flex-row sm:items-center sm:justify-between">
          <dt>
            <span className="block text-lg font-bold">{runningCosts.rows[index].name}</span>
            <span className="text-ink/75">{runningCosts.rows[index].text}</span>
          </dt>
          <dd className="shrink-0 text-xl font-extrabold">{price}</dd>
        </div>
      ))}
    </dl>
  )
}

// In the order of the texts: a site, a shop paid once, a shop on subscription.
function useRunningPrices(): string[] {
  const { language, t } = useLanguage()
  const { currency, renewal } = t.packages
  const siteRenewal = packagePrices[0].renewal!
  const shopRenewal = packagePrices[shopPackage].renewal!
  const amount = (price: number) => `${formatPrice(price, language)} ${currency}`

  return [
    `${amount(siteRenewal.amount)} ${renewal[siteRenewal.period]}`,
    `${amount(shopRenewal.amount)} ${renewal[shopRenewal.period]}`,
    `${amount(shopSubscriptionPrice)} ${renewal.month}`,
  ]
}
