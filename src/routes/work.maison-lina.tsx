import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import LinaPage from '../projects/lina/LinaPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'restaurant' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'restaurant')

export default function LinaPageRoute() {
  return (
    <ProjectShell id="restaurant">
      <LinaPage />
    </ProjectShell>
  )
}
