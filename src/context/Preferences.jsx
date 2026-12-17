import { createContext, useContext, useMemo, useLayoutEffect, useState } from 'react'
import { saved, persist } from '../lib/storage.js'
import { translate } from '../i18n/translate.js'
export const languages = { ru: 'Русский', kk: 'Қазақша', en: 'English' }
const Preferences = createContext(null)
export const usePreferences = () => useContext(Preferences)
export function PreferencesProvider({ children }) {
  const [lang, setLang] = useState(
    () => saved('language', (v) => Object.hasOwn(languages, v))[0] || 'ru',
  )
  const [dark, setDark] = useState(
    () => saved('theme', (v) => ['light', 'dark'].includes(v))[0] === 'dark',
  )
  const value = useMemo(
    () => ({ lang, setLang, dark, setDark, t: (text) => translate(text, lang) }),
    [dark, lang],
  )
  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.title = 'ARLAN — ' + value.t('одежда из Алматы')
    persist('language', [lang])
    persist('theme', [dark ? 'dark' : 'light'])
  }, [lang, dark, value])
  return <Preferences.Provider value={value}>{children}</Preferences.Provider>
}
