import { gallerySites, galleryUrl, isGalleryOnline, type GallerySiteId } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { GalleryScreen } from '../../shared/GalleryScreen'
import { GallerySiteLink } from '../../shared/GallerySiteLink'
import { ArrowIcon } from '../../shared/ui'
import { ButtonLink, Section, SectionHeading } from './ui'

// The sites of our gallery.
export function Examples() {
  const { t } = useLanguage()

  return (
    <Section id="examples">
      <SectionHeading title={t.examples.title} lead={t.examples.lead} />
      <ExampleCards sites={gallerySites} />
      <GalleryLink />
    </Section>
  )
}

// A row to swipe on phones, a grid on larger screens.
export function ExampleCards({ sites }: { sites: readonly GallerySiteId[] }) {
  const columns = sites.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-4'

  return (
    <ul className={`-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:gap-x-5 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 ${columns}`}>
      {sites.map((id) => (
        <li key={id} className="w-[78%] shrink-0 snap-start md:w-auto">
          <ExampleCard id={id} />
        </li>
      ))}
    </ul>
  )
}

// The link covers the whole card, so the picture opens the site too.
function ExampleCard({ id }: { id: GallerySiteId }) {
  const { t } = useLanguage()
  const { name, sector, feature } = t.examples.items[id]

  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-2xl border-2 border-ink">
        <GalleryScreen id={id} className="transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <h3 className="mt-4 font-display text-xl leading-tight font-bold tracking-[-0.03em] rtl:tracking-normal">
        <GallerySiteLink id={id} className="decoration-accent decoration-[3px] underline-offset-4 group-hover:underline after:absolute after:inset-0">{sector}</GallerySiteLink>
      </h3>
      <p className="mt-1.5 text-sm text-muted">
        <bdi className="font-bold text-ink">{name}</bdi> · {feature}
      </p>
    </article>
  )
}

function GalleryLink() {
  const { t, language } = useLanguage()
  if (!isGalleryOnline()) return <p className="mt-10 w-fit rounded-full border-2 border-current px-4 py-2 text-sm font-bold">{t.products.soon}</p>

  return (
    <ButtonLink href={galleryUrl(language)} external className="mt-10">
      {t.examples.all}
      <ArrowIcon />
    </ButtonLink>
  )
}
