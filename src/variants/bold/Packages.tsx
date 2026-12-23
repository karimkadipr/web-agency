import { useLanguage } from '../../i18n/language'
import { formatPrice, packageOffers, type PackageOffer } from '../../shared/packages'
import { Asterisk, ButtonLink, Section, SectionHeading } from './ui'
import { hardShadow } from './styles'

export function Packages() {
  const { t } = useLanguage()

  return (
    <Section id="packages">
      <SectionHeading title={t.packages.title} lead={t.packages.lead} />
      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        {packageOffers(t).map((offer) => (
          <PackageCard key={offer.name} offer={offer} />
        ))}
      </div>
      <IncludedEverywhere />
    </Section>
  )
}

// Outlined cards with a hard shadow; the popular one is lime and sits a little higher.
function PackageCard({ offer }: { offer: PackageOffer }) {
  const { t } = useLanguage()
  const surface = offer.isPopular ? 'bg-lime lg:-mt-4' : 'bg-card'

  return (
    <article className={`relative flex flex-col rounded-[2rem] border-2 border-ink p-7 sm:p-8 ${hardShadow} ${surface}`}>
      {offer.isPopular && (
        <span className="absolute -top-4 end-6 flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-3 py-1 text-xs font-bold">
          <Asterisk className="size-3.5" />
          {t.packages.popular}
        </span>
      )}
      <h3 className="text-xl font-extrabold">{offer.name}</h3>
      <p className="mt-2 text-ink/75">{offer.text}</p>
      <PriceLine price={offer.price} />
      <ul className="mt-6 space-y-3 border-t-2 border-ink pt-6">
        {offer.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Asterisk className="mt-1 size-4 shrink-0 text-accent" />
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink href={offer.whatsappHref} external className="mt-8 w-full">
        {t.packages.cta}
      </ButtonLink>
    </article>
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

export function PriceLine({ price, className = 'mt-8' }: { price: number | null; className?: string }) {
  const { t, language } = useLanguage()

  return (
    <div className={className}>
      {price !== null && <p className="text-sm font-bold">{t.packages.from}</p>}
      <p className="mt-1 font-display text-5xl leading-none font-extrabold tracking-[-0.05em] rtl:tracking-normal">
        {price === null ? t.packages.quote : formatPrice(price, language)}
        {price !== null && <span className="ms-2 text-xl tracking-normal">{t.packages.currency}</span>}
      </p>
    </div>
  )
}
