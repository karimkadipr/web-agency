import { gallerySites, type GallerySiteId } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { GalleryScreen } from '../../shared/GalleryScreen'
import { GallerySiteLink } from '../../shared/GallerySiteLink'
import { twoDigits } from '../../shared/format'
import { MonoLabel, Section, SectionHeading } from './ui'

export function Work() {
  const { t } = useLanguage()

  return (
    <Section id="work">
      <SectionHeading index={1} label={t.nav.work} title={t.examples.title} lead={t.examples.lead} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {gallerySites.map((id, index) => (
          <CaseCard key={id} id={id} number={index + 1} />
        ))}
      </div>
    </Section>
  )
}

// A dark case card with a bracketed header row, as on Shade.
function CaseCard({ id, number }: { id: GallerySiteId; number: number }) {
  const { t } = useLanguage()
  const { name, sector, feature } = t.examples.items[id]

  return (
    <article className="group relative flex flex-col border border-line bg-card p-4 transition-colors hover:border-ink/35">
      <MonoLabel className="mb-4">[ {twoDigits(number)} ]</MonoLabel>
      <GalleryScreen id={id} className="transition-transform duration-500 group-hover:-translate-y-1" />
      <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] rtl:tracking-normal">
        <GallerySiteLink id={id} className="after:absolute after:inset-0">{name}</GallerySiteLink>
      </h3>
      <p className="mt-1 text-sm text-ink/80">{sector}</p>
      <p className="mt-3 text-sm text-muted">{feature}</p>
    </article>
  )
}
