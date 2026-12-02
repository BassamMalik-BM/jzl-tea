import { HOURS, type Lang } from './content'

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

/** Current day (0 = Sunday) and minutes past midnight in Riyadh, wherever the visitor is. */
function riyadhNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Riyadh',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, min: Number(get('hour')) * 60 + Number(get('minute')) }
}

const forDay = (d: number) => HOURS.find((h) => h.day === d)!

export function formatTime(hhmm: string, lang: Lang) {
  const [h, m] = hhmm.split(':').map(Number)
  const d = new Date(2000, 0, 1, h, m)
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-SA-u-nu-latn' : 'en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(d)
}

/** Handles the after-midnight tail: at 1 AM Thursday we are still inside Wednesday's shift. */
export function openStatus() {
  const { day, min } = riyadhNow()
  const yesterday = forDay((day + 6) % 7)
  const today = forDay(day)
  if (min < toMin(yesterday.close)) return { open: true, until: yesterday.close, today: day }
  if (min >= toMin(today.open)) return { open: true, until: today.close, today: day }
  return { open: false, opensAt: today.open, today: day }
}
