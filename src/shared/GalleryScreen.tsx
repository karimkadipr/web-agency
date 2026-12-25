import { galleryScreen, type GallerySiteId } from '../data/gallerySites'
import { useLanguage } from '../i18n/language'

// The top of a gallery site, as it looks on a computer. Its name is always written next to it, so it needs no description.
export function GalleryScreen({ id, className = '', isFirstView = false }: { id: GallerySiteId; className?: string; isFirstView?: boolean }) {
  const { language } = useLanguage()

  return <img src={galleryScreen(id, language)} alt="" width={1200} height={750} loading={isFirstView ? 'eager' : 'lazy'} className={`h-auto w-full ${className}`} />
}
