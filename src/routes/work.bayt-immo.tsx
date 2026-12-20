import type { MetaFunction } from 'react-router'
import BaytPage from '../projects/bayt/BaytPage'
import { ProjectShell } from '../projects/ProjectShell'
import type { PageHandle } from '../routing/page'
import { projectMeta } from '../seo/meta'

export const handle: PageHandle = { project: 'listings' }

export const meta: MetaFunction = ({ location }) => projectMeta(location.pathname, 'listings')

export default function BaytPageRoute() {
  return (
    <ProjectShell id="listings">
      <BaytPage />
    </ProjectShell>
  )
}
