import type { MetaFunction } from 'react-router'
import type { PageHandle } from '../routing/page'
import { serviceMeta } from '../seo/serviceMeta'
import { ServicePage } from '../services/ServicePage'

export const handle: PageHandle = { variant: 'bold', service: 'landing' }

export const meta: MetaFunction = ({ location }) => serviceMeta(location.pathname, 'landing')

export default function LandingRoute() {
  return <ServicePage id="landing" />
}
