// External links (WhatsApp, maps) open in a new tab without giving it access to this page.
export const newTabProps = { target: '_blank', rel: 'noopener noreferrer' } as const

export function twoDigits(number: number): string {
  return String(number).padStart(2, '0')
}
