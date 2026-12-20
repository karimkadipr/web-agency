import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { ProjectId } from '../data/projects'
import { useLanguage } from '../i18n/language'
import { returnState, usePageHandle } from '../routing/page'
import { projectPath } from '../routing/paths'
import { defaultVariant } from '../variants/registry'

// Opens a concept page, remembering which variant to come back to.
export function ProjectLink({ id, className, children }: { id: ProjectId; className?: string; children: ReactNode }) {
  const { language } = useLanguage()
  const { variant = defaultVariant } = usePageHandle()

  return (
    <Link to={projectPath(language, id)} state={returnState(variant)} className={className}>
      {children}
    </Link>
  )
}
