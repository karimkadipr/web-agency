import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import type { PageHandle } from '../routing/page'
import { portfolioMeta } from '../seo/meta'
import EditorialPage from '../variants/editorial/EditorialPage'
import { PortfolioShell } from '../variants/PortfolioShell'

export const handle: PageHandle = { variant: 'editorial' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => portfolioMeta(location.pathname, 'editorial')

export default function EditorialHome() {
  return (
    <PortfolioShell variant="editorial">
      <EditorialPage />
    </PortfolioShell>
  )
}
