import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { services } from '../../data/services'
import { useLanguage } from '../../i18n/language'
import { formatPrice, packageOffers, type PackageOffer } from '../../shared/packages'
import { hasServicePages, pricingPath, servicePath } from '../../routing/paths'
import { ArrowIcon } from '../../shared/ui'
import { Asterisk, ButtonLink, Section, SectionHeading } from './ui'
import { hardShadow } from './styles'

export function Packages() {
  const { t } = useLanguage()

  return (
    <Section id="packages">
      <SectionHeading title={t.packages.title} lead={t.packages.lead} />
      <OfferCards />
      <IncludedEverywhere />
      <AllPricesLink />
    </Section>
  )
}

// With a details label, each offer that has a page of its own links to it.
export function OfferCards({ detailsLabel }: { detailsLabel?: string }) {
  const { t, language } = useLanguage()

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
      {packageOffers(t, language).map((offer, index) => (
        <PackageCard key={offer.name} offer={offer}>
          {detailsLabel && <DetailsLink packageIndex={index} label={detailsLabel} />}
        </PackageCard>
      ))}
    </div>
  )
}

function DetailsLink({ packageIndex, label }: { packageIndex: number; label: string }) {
  const { t, language } = useLanguage()
  const service = services.find((item) => item.packageIndex === packageIndex)
  if (!service || !hasServicePages(language)) return null

  return (
    <Link to={servicePath(language, service.id)} aria-label={`${label} : ${t.packages.items[packageIndex].name}`} className={detailsLinkStyle}>
      {label}
    </Link>
  )
}

const detailsLinkStyle = 'font-bold underline decoration-2 underline-offset-4 hover:decoration-accent'

// Outlined cards with a hard shadow; the popular one is lime.
function PackageCard({ offer, children }: { offer: PackageOffer; children?: ReactNode }) {
  const { t } = useLanguage()
  const surface = offer.isPopular ? 'bg-lime' : 'bg-card'

  return (
    <article className={`relative flex flex-col rounded-[2rem] border-2 border-ink p-7 lg:p-9 ${hardShadow} ${surface}`}>
      {offer.isPopular && (
        <span className="absolute -top-4 end-6 flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-3 py-1 text-xs font-bold">
          <Asterisk className="size-3.5" />
          {t.packages.popular}
        </span>
      )}
      <h3 className="text-2xl font-extrabold">{offer.name}</h3>
      <p className="mt-2 text-lg text-ink/75">{offer.text}</p>
      <div className="mt-8 flex flex-wrap items-start justify-between gap-5">
        <PriceLine offer={offer} className="min-w-48 flex-1" />
        <SubscriptionLink offer={offer} />
      </div>
      <ul className="mt-7 mb-8 grid gap-x-6 gap-y-3 border-t-2 border-ink pt-7 lg:grid-cols-2">
        {offer.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Asterisk className="mt-1 size-4 shrink-0 text-accent" />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-4">
        <ButtonLink href={offer.whatsappHref} external className="w-full sm:w-auto sm:min-w-40">
          {t.packages.cta}
        </ButtonLink>
        {children}
      </div>
    </article>
  )
}

// The monthly way to pay, which leads to both shop plans side by side.
export function SubscriptionLink({ offer }: { offer: PackageOffer }) {
  const { t, language } = useLanguage()
  if (!offer.subscriptionPrice) return null

  return (
    <Link to={`${pricingPath(language)}#shop`} className="rounded-2xl border-2 border-ink bg-lilac px-4 py-3 text-sm font-bold hover:bg-pink">
      {t.packages.subscription.or}
      <span className="block text-xl font-extrabold whitespace-nowrap">
        {formatPrice(offer.subscriptionPrice, language)} {t.packages.currency} {t.packages.renewal.month}
      </span>
      {t.packages.subscription.trial}
    </Link>
  )
}

// What nobody has to ask for, whichever package they choose.
export function IncludedEverywhere() {
  const { t } = useLanguage()

  return (
    <div className="mt-10 grid gap-5 rounded-[2rem] bg-ink p-7 text-paper sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-12">
      <h3 className="font-display text-2xl font-extrabold tracking-[-0.03em] rtl:tracking-normal">{t.packages.includedTitle}</h3>
      <ul className="grid gap-3 font-semibold sm:grid-cols-2 xl:grid-cols-4">
        {t.packages.included.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Asterisk className="mt-1 size-4 shrink-0 text-lime" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

// Extras and money questions have their own page.
export function AllPricesLink() {
  const { t, language } = useLanguage()

  return (
    <Link to={pricingPath(language)} className="mt-8 inline-flex items-center gap-3 text-lg font-bold underline decoration-2 underline-offset-4 hover:decoration-accent">
      {t.packages.allPrices}
      <ArrowIcon className="size-5 shrink-0" />
    </Link>
  )
}

export function PriceLine({ offer, className = 'mt-8' }: { offer: PackageOffer; className?: string }) {
  const { t, language } = useLanguage()

  return (
    <div className={className}>
      <p className="text-sm font-bold">{offer.priceLabel}</p>
      <p className="mt-1 font-display text-[2.75rem] leading-none lg:text-6xl font-extrabold tracking-[-0.05em] whitespace-nowrap rtl:tracking-normal">
        {formatPrice(offer.price, language)}
        <span className="ms-2 text-xl tracking-normal">{t.packages.currency}</span>
      </p>
      <p className="mt-3 text-sm font-semibold">{offer.afterwards}</p>
    </div>
  )
}
