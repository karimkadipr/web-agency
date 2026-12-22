import type { LinksFunction, MetaFunction } from 'react-router'
import { googleFontLinks } from '../fonts'
import KalimaPage from '../projects/kalima/KalimaPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'training' }

export const links: LinksFunction = () => googleFontLinks

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'training')

export default function KalimaPageRoute() {
  return (
    <ProjectShell id="training">
      <KalimaPage />
    </ProjectShell>
  )
}
