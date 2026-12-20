import type { ReactNode } from 'react'
import { dictionaries, isRtlLanguage, LanguageContext, type Language } from './language'

// The language comes from the address (/fr, /ar, /en); the document sets lang and dir from it.
export function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  const value = { language, t: dictionaries[language], isRtl: isRtlLanguage(language) }
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
