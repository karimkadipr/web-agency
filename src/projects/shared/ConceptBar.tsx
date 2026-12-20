import { Link } from 'react-router'
import { site } from '../../config'
import { useLanguage } from '../../i18n/language'
import { useReturnVariant } from '../../routing/page'
import { variantPath } from '../../routing/paths'
import { LanguageSwitcher } from '../../shared/LanguageSwitcher'

// A thin agency strip above each concept page: the way back, and the language switch.
export function ConceptBar({ projectName }: { projectName: string }) {
  const { language, t } = useLanguage()
  const returnVariant = useReturnVariant()

  return (
    <div className="relative z-30 bg-[#111] font-[Inter,'IBM_Plex_Sans_Arabic',sans-serif] text-[13px] text-white/80">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link to={{ pathname: variantPath(language, returnVariant), hash: 'work' }} className="inline-flex items-center gap-2 hover:text-white">
          <BackArrow />
          <span className="hidden sm:inline">{t.work.back}</span>
          <span className="sm:hidden">{site.brand}</span>
        </Link>
        <p className="hidden truncate text-white/55 md:block">
          {t.work.concept} · <span className="text-white">{projectName}</span> · {t.work.madeBy} {site.brand}
        </p>
        <LanguageSwitcher classes={switcherClasses} />
      </div>
    </div>
  )
}

const switcherClasses = {
  group: 'flex rounded-full bg-white/10 p-0.5',
  link: 'inline-flex items-center justify-center h-7 min-w-8 rounded-full px-2 text-white/70 transition-colors hover:text-white aria-[current=page]:bg-white aria-[current=page]:text-[#111]',
}

function BackArrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-4 rtl:-scale-x-100">
      <path d="M10 3 5 8l5 5" />
    </svg>
  )
}
