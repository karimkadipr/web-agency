import { useLocation, useMatches } from 'react-router'
import type { ProjectId } from '../data/projects'
import type { ServiceId } from '../data/services'
import { useBrowserValue } from '../shared/useBrowserValue'
import { defaultVariant, isVariantId, type VariantId } from '../variants/registry'

// What a route tells the document around it: which design variant, concept project or service it shows, or the prices.
export type PageHandle = {
  variant?: VariantId
  project?: ProjectId
  service?: ServiceId
  isPricing?: boolean
  // The not-found page is shared by every address, so it can't take its language from the path.
  notFound?: boolean
}

export function usePageHandle(): PageHandle {
  const handles = useMatches().map((match) => (match.handle ?? {}) as PageHandle)
  return Object.assign({}, ...handles)
}

// A concept page opened from the portfolio remembers the variant it came from, for its back link.
type ReturnState = { fromVariant: VariantId }

export function returnState(variant: VariantId): ReturnState {
  return { fromVariant: variant }
}

// Read only after hydration: the pre-rendered page doesn't know where the visitor came from.
export function useReturnVariant(): VariantId {
  const { state } = useLocation()
  const fromVariant = useBrowserValue(() => readReturnVariant(state))
  return fromVariant ?? defaultVariant
}

function readReturnVariant(state: unknown): VariantId {
  const value = (state as Partial<ReturnState> | null)?.fromVariant ?? null
  return isVariantId(value) ? value : defaultVariant
}
