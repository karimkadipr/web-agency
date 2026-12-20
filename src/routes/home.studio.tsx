import type { MetaFunction } from 'react-router'
import type { PageHandle } from '../routing/page'
import { portfolioMeta } from '../seo/meta'
import StudioPage from '../variants/studio/StudioPage'
import { PortfolioShell } from '../variants/PortfolioShell'

export const handle: PageHandle = { variant: 'studio' }

export const meta: MetaFunction = ({ location }) => portfolioMeta(location.pathname, 'studio')

export default function StudioHome() {
  return (
    <PortfolioShell variant="studio">
      <StudioPage />
    </PortfolioShell>
  )
}
