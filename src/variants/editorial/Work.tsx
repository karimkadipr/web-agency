import { gallerySites, type GallerySiteId } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { GalleryScreen } from '../../shared/GalleryScreen'
import { GallerySiteLink } from '../../shared/GallerySiteLink'
import { twoDigits } from '../../shared/format'
import { Section, SectionHeading } from './ui'

export function Work() {
  const { t } = useLanguage()

  return (
    <Section id="work" className="border-t border-line">
      <SectionHeading title={t.examples.title} lead={t.examples.lead} />
      <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {gallerySites.map((id, index) => (
          <SiteCard key={id} id={id} number={index + 1} />
        ))}
      </div>
    </Section>
  )
}

function SiteCard({ id, number }: { id: GallerySiteId; number: number }) {
  const { t } = useLanguage()
  const { name, sector, feature } = t.examples.items[id]

  return (
    <article className="group relative">
      <GalleryScreen id={id} className="rounded-2xl border border-line transition-transform duration-500 group-hover:-translate-y-1" />
      <h3 className="mt-5 font-display text-3xl leading-none">
        <span className="me-3 text-base text-muted tabular-nums">{twoDigits(number)}</span>
        <GallerySiteLink id={id} className="underline-offset-4 group-hover:underline after:absolute after:inset-0">{name}</GallerySiteLink>
      </h3>
      <p className="mt-2 text-sm font-medium">{sector}</p>
      <p className="mt-2 text-muted">{feature}</p>
    </article>
  )
}
