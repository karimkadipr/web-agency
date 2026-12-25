import { useMatches } from 'react-router'
import type { ServiceId } from '../data/services'
import type { VariantId } from '../variants/registry'

// What a route tells the document around it: which design variant or service it shows, or the prices.
export type PageHandle = {
  variant?: VariantId
  service?: ServiceId
  isPricing?: boolean
  // The not-found page is shared by every address, so it can't take its language from the path.
  notFound?: boolean
}

export function usePageHandle(): PageHandle {
  const handles = useMatches().map((match) => (match.handle ?? {}) as PageHandle)
  return Object.assign({}, ...handles)
}
