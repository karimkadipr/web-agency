import { projectStyle, type ProjectId } from '../../data/projects'
import { useLanguage } from '../../i18n/language'

// The drawings inside the "Why us" panels.

const posters: { id: ProjectId; position: string }[] = [
  { id: 'restaurant', position: 'mt-8 -rotate-6' },
  { id: 'clinic', position: 'z-10 -mx-1 rotate-1' },
  { id: 'listings', position: 'mt-12 rotate-6' },
]

// Three trades side by side: same studio, three different characters.
export function DesignPosters() {
  return (
    <div aria-hidden="true" className="flex items-start justify-center px-2 pb-4">
      {posters.map((poster) => (
        <Poster key={poster.id} {...poster} />
      ))}
    </div>
  )
}

function Poster({ id, position }: { id: ProjectId; position: string }) {
  const { t, isRtl } = useLanguage()
  const project = projectStyle(id)
  const text = t.projects[id]
  const fontFamily = isRtl ? project.arabicFont : project.latinFont

  return (
    <div
      className={`draw-when-near flex aspect-[9/17] w-1/3 max-w-48 min-w-0 flex-col rounded-2xl border-2 border-ink p-3 sm:rounded-3xl sm:p-4 ${position}`}
      style={{ background: project.background, color: project.ink }}
    >
      <p className="truncate text-[10px] font-bold sm:text-sm" style={{ fontFamily }}>{text.name}</p>
      <div className="mt-3 min-h-[34%] flex-1 rounded-lg sm:rounded-xl" style={{ background: project.accent }} />
      <p className="mt-3 text-[11px] leading-[1.1] font-bold sm:text-lg lg:text-base xl:text-lg rtl:leading-snug" style={{ fontFamily }}>{text.headline}</p>
      <span className="mt-3 h-2.5 w-2/3 rounded-full sm:h-3" style={{ background: project.accent }} />
    </div>
  )
}

// A browser window whose loading line has just reached the end.
export function LoadingPage() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl bg-paper">
      <div className="flex items-center gap-1.5 px-4 py-3">
        <span className="size-2.5 rounded-full bg-accent" />
        <span className="size-2.5 rounded-full bg-lime" />
        <span className="size-2.5 rounded-full bg-sky" />
        <span className="ms-3 h-5 flex-1 rounded-full bg-ink/10" />
      </div>
      <div className="loading-line h-1.5 bg-accent" />
      <div className="grid h-36 grid-cols-[1.2fr_1fr] gap-4 p-5">
        <div className="space-y-3">
          <div className="h-5 rounded-full bg-ink" />
          <div className="h-5 w-3/4 rounded-full bg-ink" />
          <div className="h-2.5 w-5/6 rounded-full bg-ink/20" />
          <div className="h-7 w-1/2 rounded-full bg-accent" />
        </div>
        <div className="rounded-xl bg-lilac" />
      </div>
    </div>
  )
}

// A search and its answer, using the dentist concept as the example.
export function SearchResult() {
  const { t } = useLanguage()
  const clinic = t.projects.clinic

  return (
    <div className="rounded-2xl border-2 border-ink bg-card p-5">
      <div className="flex min-h-11 items-center gap-3 rounded-full border-2 border-ink px-4 font-semibold">
        <SearchIcon />
        {t.why.seo.query}
      </div>
      <div className="mt-5 px-1">
        <p className="text-sm text-muted">
          {t.why.seo.example} · {clinic.sector}
        </p>
        <p className="mt-1 text-xl font-semibold text-[#1a4fc4]">
          {clinic.name} · {clinic.cta}
        </p>
        <p className="mt-1 text-[15px] text-ink/75">{clinic.summary}</p>
      </div>
    </div>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-4 shrink-0">
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3.5 3.5" />
    </svg>
  )
}
