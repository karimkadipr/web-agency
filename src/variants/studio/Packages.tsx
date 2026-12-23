import { useLanguage } from '../../i18n/language'
import { formatPrice, packageOffers, type PackageOffer } from '../../shared/packages'
import { ButtonLink, MonoLabel, Section, SectionHeading } from './ui'

export function Packages() {
  const { t, language } = useLanguage()

  return (
    <Section id="packages">
      <SectionHeading index={4} label={t.nav.packages} title={t.packages.title} lead={t.packages.lead} />
      <div className="grid gap-5 md:grid-cols-2">
        {packageOffers(t, language).map((offer) => (
          <PackageCard key={offer.name} offer={offer} />
        ))}
      </div>
    </Section>
  )
}

// The popular package gets the accent border and a soft red glow.
function PackageCard({ offer }: { offer: PackageOffer }) {
  const { t } = useLanguage()
  const frame = offer.isPopular ? 'border-accent shadow-[0_0_90px_-30px_var(--color-accent)]' : 'border-line'

  return (
    <article className={`flex flex-col rounded-2xl border bg-card p-7 ${frame}`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{offer.name}</h3>
        {offer.isPopular && <MonoLabel className="text-accent">● {t.packages.popular}</MonoLabel>}
      </div>
      <p className="mt-2 text-sm text-muted">{offer.text}</p>
      <PriceLine offer={offer} />
      <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[15px]">
        {offer.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span aria-hidden="true" className="font-mono text-accent">+</span>
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink href={offer.whatsappHref} external variant={offer.isPopular ? 'accent' : 'ghost'} className="mt-8 w-full">
        {t.packages.cta}
      </ButtonLink>
    </article>
  )
}

function PriceLine({ offer }: { offer: PackageOffer }) {
  const { t, language } = useLanguage()

  return (
    <div className="mt-8">
      <MonoLabel>{offer.priceLabel}</MonoLabel>
      <p className="mt-2 font-display text-5xl leading-none font-medium tracking-[-0.04em] rtl:tracking-normal">
        {formatPrice(offer.price, language)}
        <span className="ms-2 font-mono text-base tracking-normal text-muted">{t.packages.currency}</span>
      </p>
      <p className="mt-3 text-sm text-muted">{offer.afterwards}</p>
    </div>
  )
}
