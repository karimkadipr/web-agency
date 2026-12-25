import { useLanguage } from '../../i18n/language'
import { formatPrice, packageOffers, type PackageOffer } from '../../shared/packages'
import { ButtonLink, Section, SectionHeading } from './ui'

export function Packages() {
  const { t, language } = useLanguage()

  return (
    <Section id="packages" className="border-t border-line">
      <SectionHeading title={t.packages.title} lead={t.packages.lead} />
      <div className="grid gap-5 lg:grid-cols-3">
        {packageOffers(t, language).map((offer) => (
          <PackageCard key={offer.name} offer={offer} />
        ))}
      </div>
    </Section>
  )
}

function PackageCard({ offer }: { offer: PackageOffer }) {
  const { t } = useLanguage()
  const cardColours = offer.isPopular ? 'bg-ink text-paper' : 'bg-card text-ink'
  const mutedText = offer.isPopular ? 'text-paper/70' : 'text-muted'

  return (
    <article className={`flex flex-col rounded-3xl p-7 sm:p-8 ${cardColours}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{offer.name}</h3>
        {offer.isPopular && <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">{t.packages.popular}</span>}
      </div>
      <p className={`mt-2 ${mutedText}`}>{offer.text}</p>
      <PriceLine offer={offer} mutedText={mutedText} />
      <ul className="mt-6 space-y-3 border-t border-current/15 pt-6">
        {offer.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span aria-hidden="true" className="text-accent">✓</span>
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink href={offer.whatsappHref} external variant={offer.isPopular ? 'light' : 'solid'} className="mt-8 w-full">
        {t.packages.cta}
      </ButtonLink>
    </article>
  )
}

function PriceLine({ offer, mutedText }: { offer: PackageOffer; mutedText: string }) {
  const { t, language } = useLanguage()

  return (
    <div className="mt-8">
      <p className={`text-sm ${mutedText}`}>{offer.priceLabel}</p>
      <p className="mt-1 font-display text-5xl leading-none">
        {formatPrice(offer.price, language)} <span className="text-2xl">{t.packages.currency}</span>
      </p>
      <p className={`mt-3 text-sm ${mutedText}`}>{offer.afterwards}</p>
    </div>
  )
}
