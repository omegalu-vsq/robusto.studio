import { useEffect, useState } from 'react'
import { readLanguage, translate } from '../lib/i18n.js'
import { LanguageContext } from './useLanguage.js'

const description = 'Lucas Estrade — portfolio d’informatique visuelle. Synthèse d’image, moteurs de rendu, vision par ordinateur et expériences interactives.'

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return readLanguage(window.localStorage)
    } catch {
      return 'fr'
    }
  })

  useEffect(() => {
    document.documentElement.lang = language
    document.querySelector('meta[name="description"]')?.setAttribute('content', translate(description, language))
    try {
      window.localStorage.setItem('portfolio-language', language)
    } catch {
      // The language switch also works when storage is disabled.
    }
  }, [language])

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
      t: (message, values) => translate(message, language, values),
    }}>
      {children}
    </LanguageContext.Provider>
  )
}
