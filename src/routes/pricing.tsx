import type { MetaFunction } from 'react-router'
import { PricingPage } from '../pricing/PricingPage'
import type { PageHandle } from '../routing/page'
import { pricingMeta } from '../seo/pricingMeta'

export const handle: PageHandle = { variant: 'bold', isPricing: true }

export const meta: MetaFunction = ({ location }) => pricingMeta(location.pathname)

export default function PricingRoute() {
  return <PricingPage />
}
