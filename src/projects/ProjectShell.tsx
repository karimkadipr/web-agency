import type { ReactNode } from 'react'
import type { ProjectId } from '../data/projects'
import { useLanguage } from '../i18n/language'
import { ConceptBar } from './shared/ConceptBar'

// One concept project shown as the client's real landing page, under a thin agency bar.
export function ProjectShell({ id, children }: { id: ProjectId; children: ReactNode }) {
  const { t } = useLanguage()

  return (
    <>
      <ConceptBar projectName={t.projects[id].name} />
      {children}
    </>
  )
}
