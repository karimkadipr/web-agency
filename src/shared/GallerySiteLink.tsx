import type { ReactNode } from 'react'
import { gallerySiteUrl, isGalleryOnline, type GallerySiteId } from '../data/gallerySites'
import { useLanguage } from '../i18n/language'
import { newTabProps } from './format'

// Opens a site of the gallery. Plain text until the gallery is online.
export function GallerySiteLink({ id, className, children }: { id: GallerySiteId; className?: string; children: ReactNode }) {
  const { language } = useLanguage()
  if (!isGalleryOnline()) return children

  return (
    <a href={gallerySiteUrl(id, language)} {...newTabProps} className={className}>
      {children}
    </a>
  )
}
