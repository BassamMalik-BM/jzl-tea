import { useEffect, useState } from 'react'
import { T } from '../lib/content'
import { formatTime, openStatus } from '../lib/hours'
import { useLang } from '../lib/i18n'

export function OpenBadge({ light = false }: { light?: boolean }) {
  const { t, lang } = useLang()
  const [s, setS] = useState(openStatus)
  useEffect(() => {
    const id = window.setInterval(() => setS(openStatus()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-sm ${
        light ? 'border-halo/25 text-halo' : 'border-espresso/15 text-espresso'
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        {s.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${s.open ? 'bg-emerald-600' : 'bg-ember'}`} />
      </span>
      {s.open ? (
        <span>
          {t(T.openNow)} · {t(T.until)} {formatTime(s.until!, lang)}
        </span>
      ) : (
        <span>
          {t(T.closedNow)} · {t(T.opensAt)} {formatTime(s.opensAt!, lang)}
        </span>
      )}
    </span>
  )
}

/** Opening → closing time, ordered correctly for both reading directions. */
export function TimeRange({ open, close }: { open: string; close: string }) {
  const { lang, dir } = useLang()
  return (
    <span dir={dir} className="whitespace-nowrap tabular-nums">
      <bdi>{formatTime(open, lang)}</bdi> – <bdi>{formatTime(close, lang)}</bdi>
    </span>
  )
}
