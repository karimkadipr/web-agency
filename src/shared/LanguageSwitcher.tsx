import { Link, useLocation } from 'react-router'
import { languages, useLanguage } from '../i18n/language'
import { pathInLanguage } from '../routing/paths'

type SwitcherClasses = { group: string; link: string }

// FR / ع / EN: links to this same page in each language. The current one is styled through aria-current.
export function LanguageSwitcher({ classes }: { classes: SwitcherClasses }) {
  const { language, t } = useLanguage()
  const location = useLocation()

  return (
    <nav aria-label={t.nav.language} className={classes.group}>
      {languages.map((option) => (
        <Link
          key={option.code}
          to={{ pathname: pathInLanguage(location.pathname, option.code), hash: location.hash }}
          state={location.state}
          preventScrollReset
          hrefLang={option.code}
          lang={option.code}
          aria-current={language === option.code ? 'page' : undefined}
          className={classes.link}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  )
}
