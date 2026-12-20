import { useSyncExternalStore } from 'react'

// The pre-rendered page shows the year it was built; the visitor's browser then shows the current one.
export function useCurrentYear(): number {
  return useSyncExternalStore(neverChanges, () => new Date().getFullYear(), () => __BUILD_YEAR__)
}

function neverChanges() {
  return () => {}
}
