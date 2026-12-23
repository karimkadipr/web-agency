import { shopPackage, shopSubscriptionPrice } from '../data/packages'
import { useLanguage } from '../i18n/language'
import { whatsappLink } from '../lib/whatsapp'
import { formatPrice, packageOffers } from '../shared/packages'
import { hardShadow } from '../variants/bold/styles'
import { Asterisk, ButtonLink } from '../variants/bold/ui'
import type { ShopPlanText } from './content'
import { usePricingContent } from './usePricingContent'

// The two ways to pay for a shop, side by side.
export function ShopPlans() {
  const { language, t } = useLanguage()
  const { plans } = usePricingContent().shop
  const oneTime = packageOffers(t, language)[shopPackage]

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
      <PlanCard
        plan={plans.subscription}
        surface="bg-lilac"
        price={shopSubscriptionPrice}
        period={t.packages.renewal.month}
        note={plans.subscription.note}
        href={whatsappLink(plans.subscription.message)}
      />
      <PlanCard plan={plans.oneTime} surface="bg-card" price={oneTime.price} note={oneTime.afterwards} href={oneTime.whatsappHref} />
    </div>
  )
}

type PlanCardProps = { plan: ShopPlanText; surface: string; price: number; period?: string; note: string; href: string }

function PlanCard({ plan, surface, price, period, note, href }: PlanCardProps) {
  const { language, t } = useLanguage()

  return (
    <article className={`flex flex-col rounded-[2rem] border-2 border-ink p-7 lg:p-9 ${hardShadow} ${surface}`}>
      <h3 className="text-2xl font-extrabold">{plan.name}</h3>
      <p className="mt-2 text-lg text-ink/75">{plan.text}</p>
      <p className="mt-8 font-display text-[2.75rem] leading-none font-extrabold tracking-[-0.05em] lg:text-6xl rtl:tracking-normal">
        {formatPrice(price, language)}
        <span className="ms-2 inline-block text-xl tracking-normal">
          {t.packages.currency} {period}
        </span>
      </p>
      <p className="mt-3 text-sm font-semibold">{note}</p>
      <ul className="mt-7 mb-8 space-y-3 border-t-2 border-ink pt-7">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3">
            <Asterisk className="mt-1 size-4 shrink-0 text-ink" />
            {feature}
          </li>
        ))}
      </ul>
      <ButtonLink href={href} external className="mt-auto w-full sm:w-auto sm:self-start">
        {plan.cta}
      </ButtonLink>
    </article>
  )
}
