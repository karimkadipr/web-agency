import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import BaytPage from '../projects/bayt/BaytPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'listings' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'listings')

export default function BaytPageRoute() {
  return (
    <ProjectShell id="listings">
      <BaytPage />
    </ProjectShell>
  )
}
