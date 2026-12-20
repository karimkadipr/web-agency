import { Link } from 'react-router'
import { site } from '../config'
import { homePath } from '../routing/paths'

// One page for every unknown address, in all three languages since the address may not say which.
export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 bg-paper px-6 py-20 text-center font-body text-ink">
      <p className="font-display text-8xl leading-none">404</p>
      <div className="grid gap-8 sm:grid-cols-3 sm:gap-12">
        {messages.map((message) => (
          <div key={message.language} lang={message.language} dir={message.language === 'ar' ? 'rtl' : 'ltr'}>
            <p className="font-display text-2xl">{message.title}</p>
            <Link to={homePath(message.language)} className="mt-3 inline-block text-muted underline underline-offset-4 hover:text-ink">
              {message.link}
            </Link>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted">{site.brand}</p>
    </main>
  )
}

const messages = [
  { language: 'fr', title: 'Page introuvable', link: 'Retour à l’accueil' },
  { language: 'ar', title: 'الصفحة غير موجودة', link: 'العودة إلى الصفحة الرئيسية' },
  { language: 'en', title: 'Page not found', link: 'Back to the home page' },
] as const
