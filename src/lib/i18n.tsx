import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { L, Lang } from './content'

type Ctx = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: (l: L) => string
  switching: boolean
  toggle: () => void
}

const LangCtx = createContext<Ctx | null>(null)
const KEY = 'jzl-lang'

function initial(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'ar') return saved
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
}

export const CURTAIN_MS = 1100

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initial)
  const [switching, setSwitching] = useState(false)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  // The curtain covers the page, the language swaps underneath it, then it lifts.
  const toggle = useCallback(() => {
    if (switching) return
    setSwitching(true)
    timers.current.push(
      window.setTimeout(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), CURTAIN_MS * 0.45),
      window.setTimeout(() => setSwitching(false), CURTAIN_MS),
    )
  }, [switching])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const value = useMemo<Ctx>(
    () => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', t: (l) => l[lang], switching, toggle }),
    [lang, switching, toggle],
  )
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export function useLang() {
  const c = useContext(LangCtx)
  if (!c) throw new Error('useLang outside LangProvider')
  return c
}
