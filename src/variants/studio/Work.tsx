import { projects, type ProjectStyle } from '../../data/projects'
import { useLanguage } from '../../i18n/language'
import { ProjectLink } from '../../shared/ProjectLink'
import { ProjectPreview } from '../../shared/ProjectPreview'
import { ArrowIcon } from '../../shared/ui'
import { twoDigits } from '../../shared/format'
import { MonoLabel, Section, SectionHeading } from './ui'

export function Work() {
  const { t } = useLanguage()

  return (
    <Section id="work">
      <SectionHeading index={1} label={t.nav.work} title={t.work.title} lead={t.work.lead} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <CaseCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>
    </Section>
  )
}

// A dark case card with a bracketed header row, as on Shade.
function CaseCard({ project, number }: { project: ProjectStyle; number: number }) {
  const { t } = useLanguage()
  const text = t.projects[project.id]

  return (
    <article className="group relative flex flex-col border border-line bg-card p-4 transition-colors hover:border-ink/35">
      <div className="mb-4 flex items-center justify-between">
        <MonoLabel>[ {twoDigits(number)} ]</MonoLabel>
        <MonoLabel className="text-accent">{t.work.concept}</MonoLabel>
      </div>
      <div className="transition-transform duration-500 group-hover:-translate-y-1">
        <ProjectPreview project={project} />
      </div>
      <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] rtl:tracking-normal">
        <ProjectLink id={project.id} className="after:absolute after:inset-0">{text.name}</ProjectLink>
      </h3>
      <p className="mt-1 text-sm text-ink/80">{text.sector}</p>
      <p className="mt-3 text-sm text-muted">{text.summary}</p>
      <ul className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-5">
        {text.features.map((feature) => (
          <li key={feature}>
            <MonoLabel className="normal-case">+ {feature}</MonoLabel>
          </li>
        ))}
      </ul>
      <MonoLabel className="mt-4 inline-flex items-center gap-1.5 text-accent">
        {t.work.open}
        <ArrowIcon className="size-3.5" />
      </MonoLabel>
    </article>
  )
}
