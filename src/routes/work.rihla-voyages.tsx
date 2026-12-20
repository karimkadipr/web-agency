import type { MetaFunction } from 'react-router'
import RihlaPage from '../projects/rihla/RihlaPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'travel' }

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'travel')

export default function RihlaPageRoute() {
  return (
    <ProjectShell id="travel">
      <RihlaPage />
    </ProjectShell>
  )
}
