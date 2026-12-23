import type { MetaFunction } from 'react-router'
import type { PageHandle } from '../routing/page'
import { serviceMeta } from '../seo/serviceMeta'
import { ServicePage } from '../services/ServicePage'

export const handle: PageHandle = { variant: 'bold', service: 'shop' }

export const meta: MetaFunction = ({ location }) => serviceMeta(location.pathname, 'shop')

export default function ShopRoute() {
  return <ServicePage id="shop" />
}
