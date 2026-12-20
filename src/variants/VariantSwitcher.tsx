import { Link } from 'react-router'
import { useLanguage } from '../i18n/language'
import { variantPath } from '../routing/paths'
import { variants, type VariantId } from './registry'

// A floating pill to flip between design variants while choosing. Same look on every variant.
export function VariantSwitcher({ current }: { current: VariantId }) {
  const { language } = useLanguage()

  return (
    <nav
      dir="ltr"
      aria-label="Design variant"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#111]/90 p-1 font-[Inter,sans-serif] text-[13px] text-white shadow-[0_8px_30px_rgba(0,0,0,0.25)] ring-1 ring-white/15 backdrop-blur"
    >
      <span className="hidden px-3 text-white/55 sm:inline">Variant</span>
      {variants.map((variant, index) => (
        <Link
          key={variant.id}
          to={variantPath(language, variant.id)}
          aria-current={current === variant.id ? 'page' : undefined}
          className="inline-flex h-9 items-center rounded-full px-3.5 text-white/75 transition-colors hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-[#111]"
        >
          <span className="me-1.5 text-current/50 tabular-nums">{index + 1}</span>
          {variant.label}
        </Link>
      ))}
    </nav>
  )
}
