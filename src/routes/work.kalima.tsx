import type { MetaFunction } from 'react-router'
import KalimaPage from '../projects/kalima/KalimaPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'training' }

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'training')

export default function KalimaPageRoute() {
  return (
    <ProjectShell id="training">
      <KalimaPage />
    </ProjectShell>
  )
}
