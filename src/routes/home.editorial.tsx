import type { MetaFunction } from 'react-router'
import type { PageHandle } from '../routing/page'
import { portfolioMeta } from '../seo/meta'
import EditorialPage from '../variants/editorial/EditorialPage'
import { PortfolioShell } from '../variants/PortfolioShell'

export const handle: PageHandle = { variant: 'editorial' }

export const meta: MetaFunction = ({ location }) => portfolioMeta(location.pathname, 'editorial')

export default function EditorialHome() {
  return (
    <PortfolioShell variant="editorial">
      <EditorialPage />
    </PortfolioShell>
  )
}
