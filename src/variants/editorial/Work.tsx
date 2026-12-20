import { projects, type ProjectStyle } from '../../data/projects'
import { useLanguage } from '../../i18n/language'
import { ProjectLink } from '../../shared/ProjectLink'
import { ProjectPreview } from '../../shared/ProjectPreview'
import { ArrowIcon } from '../../shared/ui'
import { twoDigits } from '../../shared/format'
import { Section, SectionHeading } from './ui'

export function Work() {
  const { t } = useLanguage()

  return (
    <Section id="work" className="border-t border-line">
      <SectionHeading title={t.work.title} lead={t.work.lead} />
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>
    </Section>
  )
}

function ProjectCard({ project, number }: { project: ProjectStyle; number: number }) {
  const { t } = useLanguage()
  const text = t.projects[project.id]

  return (
    <article className="group relative">
      <div className="transition-transform duration-500 group-hover:-translate-y-1">
        <ProjectPreview project={project} />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-3xl leading-none">
          <span className="me-3 text-base text-muted tabular-nums">{twoDigits(number)}</span>
          <ProjectLink id={project.id} className="after:absolute after:inset-0">{text.name}</ProjectLink>
        </h3>
        <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-muted">{t.work.concept}</span>
      </div>
      <p className="mt-2 text-sm font-medium">{text.sector}</p>
      <p className="mt-2 text-muted">{text.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {text.features.map((feature) => (
          <li key={feature} className="rounded-full bg-card px-3 py-1 text-[13px]">
            {feature}
          </li>
        ))}
      </ul>
      <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 group-hover:underline">
        {t.work.open}
        <ArrowIcon />
      </p>
    </article>
  )
}
