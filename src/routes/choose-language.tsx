import { Link, type MetaFunction } from 'react-router'
import { site } from '../config'
import { languages } from '../i18n/language'
import type { PageHandle } from '../routing/page'
import { defaultLanguage, homePath } from '../routing/paths'
import { absoluteUrl } from '../seo/meta'

export const handle: PageHandle = { variant: 'bold' }

// "/" has no language of its own. On Vercel it redirects by the browser's language (vercel.json);
// on any other host this page forwards to the default language, with links in case it doesn't.
export const meta: MetaFunction = () => [
  { title: site.brand },
  { name: 'robots', content: 'noindex' },
  { httpEquiv: 'refresh', content: `0; url=${homePath(defaultLanguage)}` },
  { tagName: 'link', rel: 'canonical', href: absoluteUrl(homePath(defaultLanguage)) },
]

export default function ChooseLanguage() {
  return (
    <main className="flex min-h-screen items-center justify-center gap-6 bg-paper font-body text-xl text-ink">
      {languages.map((option) => (
        <Link key={option.code} to={homePath(option.code)} hrefLang={option.code} className="underline underline-offset-4">
          {option.label}
        </Link>
      ))}
    </main>
  )
}
