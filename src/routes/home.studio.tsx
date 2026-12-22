import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import type { PageHandle } from '../routing/page'
import { portfolioMeta } from '../seo/meta'
import StudioPage from '../variants/studio/StudioPage'
import { PortfolioShell } from '../variants/PortfolioShell'

export const handle: PageHandle = { variant: 'studio' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => portfolioMeta(location.pathname, 'studio')

export default function StudioHome() {
  return (
    <PortfolioShell variant="studio">
      <StudioPage />
    </PortfolioShell>
  )
}
