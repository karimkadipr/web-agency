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
    <Section id="work">
      <SectionHeading title={t.work.title} lead={t.work.lead} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ColourCard key={project.id} project={project} number={index + 1} />
        ))}
      </div>
    </Section>
  )
}

// Each card wears its project's own accent colour (Contra), the preview tilted a little.
function ColourCard({ project, number }: { project: ProjectStyle; number: number }) {
  const { t } = useLanguage()
  const text = t.projects[project.id]
  const tilt = number % 2 === 0 ? 'rotate-2' : '-rotate-2'

  return (
    <article className="group relative flex flex-col rounded-[2rem] p-5 sm:p-6" style={{ background: project.accent, color: project.onAccent }}>
      <div className="flex items-start justify-between gap-3">
        <p className="font-display text-2xl leading-tight font-bold tracking-[-0.03em] rtl:tracking-normal">{text.sector}</p>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-current text-sm font-bold tabular-nums">{twoDigits(number)}</span>
      </div>
      <div className={`my-7 transition-transform duration-500 group-hover:rotate-0 ${tilt}`}>
        <ProjectPreview project={project} />
      </div>
      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-3xl font-extrabold tracking-[-0.04em] rtl:tracking-normal">
            <ProjectLink id={project.id} className="after:absolute after:inset-0">{text.name}</ProjectLink>
          </h3>
          <p className="mt-1 text-sm">{text.summary}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="w-fit rounded-full border-2 border-current px-3 py-1 text-xs font-bold">{t.work.concept}</span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold underline-offset-4 group-hover:underline">
          {t.work.open}
          <ArrowIcon />
        </span>
      </div>
    </article>
  )
}
