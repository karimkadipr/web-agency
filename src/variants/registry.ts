export type VariantId = 'editorial' | 'studio' | 'bold'

export type Variant = {
  id: VariantId
  label: string
  // Background colour, for the browser's theme-color.
  paper: string
}

export const variants: Variant[] = [
  { id: 'editorial', label: 'Editorial', paper: '#f6f5f1' },
  { id: 'studio', label: 'Studio', paper: '#0b0b0c' },
  { id: 'bold', label: 'Bold', paper: '#fff8ee' },
]

export const defaultVariant: VariantId = 'editorial'

export function isVariantId(value: string | null): value is VariantId {
  return variants.some((variant) => variant.id === value)
}
