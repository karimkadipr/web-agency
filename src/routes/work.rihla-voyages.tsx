import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import RihlaPage from '../projects/rihla/RihlaPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'travel' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'travel')

export default function RihlaPageRoute() {
  return (
    <ProjectShell id="travel">
      <RihlaPage />
    </ProjectShell>
  )
}
