import type { ProjectStyle } from '../data/projects'
import { useLanguage } from '../i18n/language'

// A small drawn mock-up of a concept project's landing page, in that project's colours and fonts.
export function ProjectPreview({ project }: { project: ProjectStyle }) {
  const { t, isRtl } = useLanguage()
  const text = t.projects[project.id]
  const font = isRtl ? project.arabicFont : project.latinFont

  return (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      <BrowserBar />
      <div className="draw-when-near flex aspect-[4/3] flex-col gap-3 p-5 sm:p-6" style={{ background: project.background, color: project.ink }}>
        <PreviewNav name={text.name} font={font} accent={project.accent} />
        <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-4">
          <div className="flex flex-col items-start gap-3">
            <p className="text-[clamp(1.05rem,2.4vw,1.6rem)] leading-[1.05] rtl:leading-snug" style={{ fontFamily: font, fontWeight: 700 }}>
              {text.headline}
            </p>
            <span
              className="rounded-full px-3 py-1.5 text-[11px] font-semibold"
              style={{ background: project.accent, color: project.onAccent }}
            >
              {text.cta}
            </span>
          </div>
          <PreviewImage accent={project.accent} ink={project.ink} />
        </div>
      </div>
    </div>
  )
}

function BrowserBar() {
  return (
    <div className="flex items-center gap-1.5 border-b border-ink/10 bg-card px-4 py-2.5">
      <span className="size-2 rounded-full bg-ink/15" />
      <span className="size-2 rounded-full bg-ink/15" />
      <span className="size-2 rounded-full bg-ink/15" />
    </div>
  )
}

function PreviewNav({ name, font, accent }: { name: string; font: string; accent: string }) {
  return (
    <div className="flex items-center justify-between text-[11px]">
      <span className="text-sm" style={{ fontFamily: font, fontWeight: 700 }}>{name}</span>
      <span className="flex items-center gap-2 opacity-60">
        <span className="h-1 w-6 rounded-full bg-current" />
        <span className="h-1 w-6 rounded-full bg-current" />
        <span className="size-2 rounded-full" style={{ background: accent }} />
      </span>
    </div>
  )
}

function PreviewImage({ accent, ink }: { accent: string; ink: string }) {
  return (
    <div
      className="h-full min-h-24 rounded-xl"
      style={{ background: `linear-gradient(150deg, ${accent} 0%, ${accent}99 45%, ${ink}22 100%)` }}
    />
  )
}
