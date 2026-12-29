import { createContext, useContext, useEffect } from 'react'
import { languages, translations } from '../data/translations'
import { useSavedState } from '../hooks/useSavedState'

const LocaleContext = createContext(null)

export function LocaleProvider({ children }) {
  const [lang, setLang] = useSavedState('serur.language', 'az',
    saved => Object.hasOwn(languages, saved) ? saved : 'az')
  const t = translations[lang]
  const currency = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 })
  const money = price => currency.format(price) + ' ₼'

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = 'Şərur – ' + t.menu
  }, [lang, t])

  return (
    <LocaleContext.Provider value={{ lang, setLang, t, money }}>
      {children}
    </LocaleContext.Provider>
  )
}

export const useLocale = () => useContext(LocaleContext)
