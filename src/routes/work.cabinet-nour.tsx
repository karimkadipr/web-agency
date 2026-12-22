import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import NourPage from '../projects/nour/NourPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'clinic' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'clinic')

export default function NourPageRoute() {
  return (
    <ProjectShell id="clinic">
      <NourPage />
    </ProjectShell>
  )
}
