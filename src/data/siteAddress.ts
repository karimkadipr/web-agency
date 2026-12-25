import { site } from '../config'

export type SiteId = keyof typeof site.productSites | 'gallery'

const addresses: Record<SiteId, string> = { ...site.productSites, gallery: site.gallerySite }

// Each project's preview on this computer, only used by "npm run build:local".
const localAddresses: Record<SiteId, string> = {
  sahla: 'http://localhost:5196',
  stokaty: 'http://localhost:5291',
  shops: 'http://localhost:5300',
  gallery: 'http://localhost:5401',
}

// Empty while the site is not online.
export function siteAddress(id: SiteId): string {
  return addresses[id] || (isLocalBuild() ? localAddresses[id] : '')
}

function isLocalBuild(): boolean {
  return import.meta.env.MODE === 'preview'
}
