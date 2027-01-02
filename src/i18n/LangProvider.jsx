import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { chrome } from './chrome'
import { pages } from './pages'

export const LANG_STORAGE = 'rw-lang'

const strings = {
  en: { ...chrome.en, ...pages.en },
  te: { ...chrome.te },
}

/** The Telugu text is large, so it is fetched only for a visitor who reads the site in Telugu.
 *  If it cannot be fetched, those lines stay in English. */
let telugu
function loadLang(lang) {
  if (lang !== 'te') return Promise.resolve()
  telugu ??= import('./telugu').then((file) => { Object.assign(strings.te, file.default) }).catch(() => { telugu = undefined })
  return telugu
}

function format(str, vars) {
  if (!vars) return str
  return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] == null ? `{${k}}` : String(vars[k])))
}

const LangContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (key, vars) => format(strings.en[key] ?? key, vars),
})

/* The header language switch is removed (Dec 2026), so the site always opens in
   English. A visitor who picked Telugu earlier would otherwise be stuck in it.
   Telugu strings stay in src/i18n for when the switch comes back. */
function readLang() {
  return 'en'
}

/** The text of the saved language, ready before the first render. */
export const savedLangReady = () => loadLang(readLang())

export function applyDocumentLang(lang) {
  const next = lang === 'te' ? 'te' : 'en'
  document.documentElement.lang = next
  document.documentElement.setAttribute('data-lang', next)
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(readLang)
  const lastPick = useRef(null)

  useEffect(() => {
    applyDocumentLang(lang)
    try { localStorage.setItem(LANG_STORAGE, lang) } catch { /* storage blocked */ }
  }, [lang])

  const t = useCallback((key, vars) => format(strings[lang]?.[key] ?? strings.en[key] ?? key, vars), [lang])
  const setLang = useCallback((next) => {
    const wanted = next === 'te' ? 'te' : 'en'
    lastPick.current = wanted
    loadLang(wanted).then(() => { if (lastPick.current === wanted) setLangState(wanted) })
  }, [])
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t])

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}
