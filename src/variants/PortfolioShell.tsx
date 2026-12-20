import type { ReactNode } from 'react'
import type { VariantId } from './registry'
import { VariantSwitcher } from './VariantSwitcher'

// The agency's own site in one design variant, with the switcher to compare the others.
export function PortfolioShell({ variant, children }: { variant: VariantId; children: ReactNode }) {
  return (
    <>
      {children}
      <VariantSwitcher current={variant} />
    </>
  )
}
