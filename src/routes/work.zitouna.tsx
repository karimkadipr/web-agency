import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import ZitounaPage from '../projects/zitouna/ZitounaPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'shop' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'shop')

export default function ZitounaPageRoute() {
  return (
    <ProjectShell id="shop">
      <ZitounaPage />
    </ProjectShell>
  )
}
