import { useSyncExternalStore } from 'react'

// A value only the visitor's browser knows, such as today's date.
// It is null in the pre-rendered page and during hydration, so both renders agree, then fills in.
// read must return a plain value (string, number, boolean) so React can compare it.
export function useBrowserValue<T extends string | number | boolean>(read: () => T): T | null {
  return useSyncExternalStore(neverChanges, read, () => null)
}

function neverChanges() {
  return () => {}
}
