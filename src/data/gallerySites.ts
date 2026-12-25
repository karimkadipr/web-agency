import type { Language } from '../routing/paths'
import { siteAddress } from './siteAddress'

// The example sites of the landing-gallery project. The texts live in the i18n dictionaries.
export const gallerySites = ['kanoun', 'triq', 'hadid', 'mizan', 'bunn', 'sahn', 'warda', 'qasr'] as const
export type GallerySiteId = (typeof gallerySites)[number]

export function isGalleryOnline(): boolean {
  return siteAddress('gallery') !== ''
}

export function galleryUrl(language: Language): string {
  return `${siteAddress('gallery')}/${language}`
}

export function gallerySiteUrl(id: GallerySiteId, language: Language): string {
  return `${galleryUrl(language)}/${id}`
}

export function galleryScreen(id: GallerySiteId, language: Language): string {
  return `/gallery/${id}-${language}.webp`
}

// The top of the site on a phone. Only the sites in the "Why us" posters have one.
export type PosterSiteId = Extract<GallerySiteId, 'kanoun' | 'warda' | 'hadid'>

export function galleryPhoneScreen(id: PosterSiteId, language: Language): string {
  return `/gallery/${id}-${language}-phone.webp`
}
