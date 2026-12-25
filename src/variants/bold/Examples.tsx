import { galleryScreen, gallerySites, gallerySiteUrl, galleryUrl, isGalleryOnline, type GallerySiteId } from '../../data/gallerySites'
import { useLanguage } from '../../i18n/language'
import { newTabProps } from '../../shared/format'
import { ArrowIcon } from '../../shared/ui'
import { ButtonLink, Section, SectionHeading } from './ui'

// The sites of our gallery: a row to swipe on phones, a grid on larger screens.
export function Examples() {
  const { t } = useLanguage()

  return (
    <Section id="examples">
      <SectionHeading title={t.examples.title} lead={t.examples.lead} />
      <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-x-5 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4">
        {gallerySites.map((id) => (
          <li key={id} className="w-[78%] shrink-0 snap-start md:w-auto">
            <ExampleCard id={id} />
          </li>
        ))}
      </ul>
      <GalleryLink />
    </Section>
  )
}

function ExampleCard({ id }: { id: GallerySiteId }) {
  const { t, language } = useLanguage()
  const { name, sector, feature } = t.examples.items[id]

  return (
    <article className="group relative">
      <div className="overflow-hidden rounded-2xl border-2 border-ink">
        <img src={galleryScreen(id, language)} alt="" width={1200} height={750} loading="lazy" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <h3 className="mt-4 font-display text-xl leading-tight font-bold tracking-[-0.03em] rtl:tracking-normal">
        {isGalleryOnline() ? <ExampleLink id={id}>{sector}</ExampleLink> : sector}
      </h3>
      <p className="mt-1.5 text-sm text-muted">
        <bdi className="font-bold text-ink">{name}</bdi> · {feature}
      </p>
    </article>
  )
}

// Covers the whole card, so the picture opens the site too.
function ExampleLink({ id, children }: { id: GallerySiteId; children: string }) {
  const { language } = useLanguage()

  return (
    <a href={gallerySiteUrl(id, language)} {...newTabProps} className="decoration-accent decoration-[3px] underline-offset-4 group-hover:underline after:absolute after:inset-0">
      {children}
    </a>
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
