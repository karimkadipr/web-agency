import { galleryPhoneScreen, type PosterSiteId } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { SearchIcon } from './WhyIcons'

// The drawings inside the "Why us" panels.

const posters: { id: PosterSiteId; position: string }[] = [
  { id: 'kanoun', position: 'mt-8 -rotate-6' },
  { id: 'warda', position: 'z-10 -mx-1 rotate-1' },
  { id: 'hadid', position: 'mt-12 rotate-6' },
]

// Three trades side by side: same studio, three different characters.
export function DesignPosters() {
  const { language } = useLanguage()

  return (
    <div aria-hidden="true" className="flex items-start justify-center px-2 pb-4">
      {posters.map(({ id, position }) => (
        <img key={id} src={galleryPhoneScreen(id, language)} alt="" width={390} height={737} loading="lazy" className={`h-auto w-1/3 max-w-48 min-w-0 rounded-2xl border-2 border-ink sm:rounded-3xl ${position}`} />
      ))}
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

// A search and its answer, using the law firm of our gallery as the example.
export function SearchResult() {
  const { t } = useLanguage()
  const { name, sector, feature } = t.examples.items.mizan

  return (
    <div className="rounded-2xl border-2 border-ink bg-card p-5">
      <div className="flex min-h-11 items-center gap-3 rounded-full border-2 border-ink px-4 py-1.5 leading-tight font-semibold">
        <SearchIcon className="size-4 shrink-0" />
        {t.why.seo.query}
      </div>
      <div className="mt-5 px-1">
        <p className="text-sm text-muted">
          {t.why.seo.example} · {sector}
        </p>
        <p className="mt-1 text-xl font-semibold text-[#1a4fc4]">
          {name} · {sector}
        </p>
        <p className="mt-1 text-[15px] text-ink/75">{feature}</p>
      </div>
    </div>
  )
}
