import type { MetaFunction } from 'react-router'
import type { PageHandle } from '../routing/page'
import { portfolioMeta } from '../seo/meta'
import BoldPage from '../variants/bold/BoldPage'
import { PortfolioShell } from '../variants/PortfolioShell'

export const handle: PageHandle = { variant: 'bold' }

export const meta: MetaFunction = ({ location }) => portfolioMeta(location.pathname, 'bold')

export default function BoldHome() {
  return (
    <PortfolioShell variant="bold">
      <BoldPage />
    </PortfolioShell>
  )
}
