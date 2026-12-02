import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowUp, ArrowUpRight, MapPin, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BUSINESS, DAY_NAMES, HOURS, NAV, T } from '../lib/content'
import { useLang } from '../lib/i18n'
import { Wordmark } from './Mark'
import { TimeRange } from './OpenBadge'
import { PetalBand } from './PetalBand'
import { Terrazzo } from './Terrazzo'

let lenis: Lenis | null = null
export const scrollToTop = (immediate = false) =>
  lenis ? lenis.scrollTo(0, { immediate, duration: 1.6 }) : window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })

export function SmoothScroll() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 })
    let raf = 0
    const loop = (t: number) => {
      lenis?.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [])
  useEffect(() => {
    scrollToTop(true)
  }, [pathname])
  return null
}

function LangButton({ light }: { light?: boolean }) {
  const { lang, toggle } = useLang()
  return (
    <button
      onClick={toggle}
      className={`group relative h-10 overflow-hidden rounded-full border px-4 text-sm transition-colors ${
        light ? 'border-halo/30 text-halo hover:bg-halo hover:text-tea' : 'border-espresso/20 hover:border-tea hover:bg-tea hover:text-halo'
      }`}
      aria-label={lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
    >
      <span className="block transition-transform duration-500 group-hover:-translate-y-[150%]">{lang === 'en' ? 'عربي' : 'English'}</span>
      <span className="absolute inset-0 flex translate-y-[150%] items-center justify-center transition-transform duration-500 group-hover:translate-y-0">
        {lang === 'en' ? 'AR' : 'EN'}
      </span>
    </button>
  )
}

export function Header({ overHero }: { overHero: boolean }) {
  const { t, dir } = useLang()
  const corner = dir === 'rtl' ? '0% 0%' : '100% 0%'
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 240)
    setSolid(y > 40)
  })
  useEffect(() => setOpen(false), [pathname])

  const light = overHero && !solid
  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          solid ? 'border-b border-espresso/10 bg-plaster/85 backdrop-blur-md' : 'bg-transparent'
        }`}
        animate={{ y: hidden && !open ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container-x flex h-20 items-center justify-between">
          <Link to="/" aria-label="JZL Tea home">
            <Wordmark light={light} />
          </Link>
          <nav className={`hidden items-center gap-9 text-[0.95rem] md:flex ${light ? 'text-halo' : 'text-espresso'}`}>
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end className="link-pour">
                {t(n.label)}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LangButton light={light} />
            <button
              className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border md:hidden ${
                light ? 'border-halo/30' : 'border-espresso/20'
              }`}
              onClick={() => setOpen(true)}
              aria-label="Menu"
            >
              <span className={`h-px w-4 ${light ? 'bg-halo' : 'bg-espresso'}`} />
              <span className={`h-px w-4 ${light ? 'bg-halo' : 'bg-espresso'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-tea text-halo md:hidden"
            initial={{ clipPath: `circle(0% at ${corner})` }}
            animate={{ clipPath: `circle(150% at ${corner})` }}
            exit={{ clipPath: `circle(0% at ${corner})` }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <Terrazzo dark opacity={0.25} />
            <div className="container-x relative flex h-20 items-center justify-between">
              <Wordmark light />
              <button onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full border border-halo/30" aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <nav className="container-x relative mt-10 flex flex-1 flex-col gap-2">
              {NAV.map((n, i) => (
                <motion.div
                  key={n.to}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink to={n.to} end className="flex items-baseline gap-4 border-b border-halo/15 py-4 font-display text-5xl">
                    <span className="font-sans text-xs text-rattan-light">0{i + 1}</span>
                    {t(n.label)}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="container-x relative pb-10 text-sm text-halo/80">
              <a href={`tel:${BUSINESS.phoneIntl}`} dir="ltr" className="block">
                {BUSINESS.phoneDisplay}
              </a>
              <p className="mt-1">{t(BUSINESS.address)}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Footer() {
  const { t, lang } = useLang()
  return (
    <footer className="relative overflow-hidden bg-espresso pt-16 text-halo">
      <Terrazzo dark opacity={0.35} />
      <PetalBand className="relative text-rattan/40" speed={80} />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark light />
          <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-halo/90">{t(T.footerLine)}</p>
        </div>
        <div className="md:col-span-3">
          <p className="label text-rattan-light">{t(T.visitKicker)}</p>
          <a href={BUSINESS.maps} target="_blank" rel="noreferrer" className="mt-4 flex gap-2 text-halo/85 hover:text-halo">
            <MapPin size={16} className="mt-1 shrink-0" />
            <span>
              {t(BUSINESS.address)}
              <br />
              <span className="text-sm text-halo/55">{t(BUSINESS.building)}</span>
            </span>
          </a>
          <a href={`tel:${BUSINESS.phoneIntl}`} className="mt-4 flex items-center gap-2 text-halo/85 hover:text-halo">
            <Phone size={16} />
            <span dir="ltr">{BUSINESS.phoneDisplay}</span>
          </a>
          <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="link-pour mt-4 inline-flex items-center gap-1 text-rattan-light">
            {t(T.whatsapp)} <ArrowUpRight size={14} className="rtl:-scale-x-100" />
          </a>
        </div>
        <div className="md:col-span-4">
          <p className="label text-rattan-light">{t(T.hoursTitle)}</p>
          <ul className="mt-4 space-y-1.5 text-sm text-halo/80">
            {HOURS.map((h) => (
              <li key={h.day} className="flex justify-between gap-6 border-b border-halo/10 pb-1.5">
                <span>{DAY_NAMES[lang][h.day]}</span>
                <TimeRange open={h.open} close={h.close} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative select-none overflow-hidden" aria-hidden>
        <p className="whitespace-nowrap text-center font-display text-[17vw] leading-[0.8] text-halo/[0.07]" dir="ltr">
          JZL TEA
        </p>
      </div>
      <div className="container-x relative flex flex-col items-start justify-between gap-4 border-t border-halo/10 py-6 text-xs text-halo/50 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} JZL Tea · شاهي جزل. {t(T.rights)}
        </p>
        <div className="flex items-center gap-6">
          <a href="https://desiglo.com" target="_blank" rel="noreferrer" className="hover:text-halo">
            {lang === 'ar' ? 'تصميم Desiglo' : 'Website by Desiglo'}
          </a>
          <button onClick={() => scrollToTop()} className="inline-flex items-center gap-1.5 hover:text-halo">
            {t(T.backTop)} <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  )
}
