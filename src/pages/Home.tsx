import { animate, motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { OpenBadge, TimeRange } from '../components/OpenBadge'
import { PetalBand } from '../components/PetalBand'
import { PoetryWall } from '../components/PoetryWall'
import { ArchReveal, FadeUp, Kicker, Words } from '../components/Reveal'
import { Terrazzo } from '../components/Terrazzo'
import { BUSINESS, DAY_NAMES, HOURS, MENU, T } from '../lib/content'
import { openStatus } from '../lib/hours'
import { useLang } from '../lib/i18n'

const ease = [0.22, 1, 0.36, 1] as const

function Hero({ ready }: { ready: boolean }) {
  const { t, lang } = useLang()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const smallY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-plaster pt-28 lg:pt-24">
      <Terrazzo opacity={0.28} />
      {/* vertical rail */}
      <div className="absolute inset-y-0 hidden items-center ltr:left-6 rtl:right-6 xl:flex">
        <span className="label rotate-180 text-espresso/40 [writing-mode:vertical-rl]" dir="ltr">
          Al Hamra · Riyadh · 13217
        </span>
      </div>

      <div className="container-x relative grid min-h-[calc(100svh-7rem)] items-center gap-12 lg:grid-cols-12">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 lg:col-span-6">
          {ready && (
            <>
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease }}
                className="label inline-flex items-center gap-3 text-tea"
              >
                <span className="h-px w-8 bg-tea" />
                {t(T.heroKicker)}
              </motion.span>
              <h1
                key={lang}
                className={`mt-7 font-display text-espresso ${
                  lang === 'ar' ? 'text-[3.4rem] leading-[1.25] sm:text-7xl lg:text-[5.6rem]' : 'text-[3.6rem] leading-[0.98] sm:text-7xl lg:text-[6.4rem]'
                }`}
              >
                <Words text={t(T.heroTitleA)} delay={0.1} />
                <br />
                <span className="text-tea">
                  <Words text={t(T.heroTitleB)} delay={0.3} />
                </span>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.7 }}
                className="mt-8 max-w-md text-lg leading-relaxed text-espresso-soft"
              >
                {t(T.heroBody)}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.85 }}
                className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5"
              >
                <Link to="/menu" className="btn-pour">
                  <span>{t(T.seeMenu)}</span>
                  <ArrowUpRight size={18} className="rtl:-scale-x-100" />
                </Link>
                <a href={BUSINESS.maps} target="_blank" rel="noreferrer" className="link-pour inline-flex items-center gap-2 text-espresso">
                  <MapPin size={16} /> {t(T.directions)}
                </a>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mt-10">
                <OpenBadge />
              </motion.div>
            </>
          )}
        </motion.div>

        <div className="relative h-[68vh] min-h-[440px] lg:col-span-6 lg:h-[80vh]">
          {ready && (
            <>
              <motion.div style={{ y: imgY }} className="absolute inset-y-0 ltr:right-0 rtl:left-0 w-[78%] sm:w-[70%]">
                <ArchReveal src="/images/arch-mirror.webp" alt="Mirrored arch and lounge at JZL Tea" className="h-full" priority />
              </motion.div>
              <motion.div
                style={{ y: smallY }}
                className="absolute bottom-[6%] w-[44%] sm:w-[38%] ltr:left-0 rtl:right-0"
              >
                <div className="relative aspect-[3/4]">
                  <svg viewBox="0 0 60 60" className="steam absolute -top-14 left-1/2 h-16 w-16 -translate-x-1/2" fill="none" stroke="#2E2320" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
                    <path d="M22 58 C14 44 30 34 22 16" />
                    <path d="M30 58 C22 42 40 32 30 10" />
                    <path d="M38 58 C30 44 46 34 38 16" />
                  </svg>
                  <ArchReveal src="/images/red-glass-flowers.webp" alt="A glass of red tea at JZL" className="h-full" delay={0.35} priority />
                </div>
              </motion.div>
              {/* circular stamp */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 1.2, duration: 1, ease }}
                className="absolute top-[8%] hidden h-28 w-28 sm:block ltr:left-[8%] rtl:right-[8%]"
              >
                <motion.svg viewBox="0 0 100 100" className="h-full w-full" direction="ltr" style={{ direction: 'ltr' }} animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }} aria-hidden>
                  <defs>
                    <path id="ring" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                  </defs>
                  <text fontSize="8.4" fill="#8C1D18" fontFamily="Figtree" fontWeight="600">
                    <textPath href="#ring" textLength="236" lengthAdjust="spacing">SPECIALITY TEA · AL HAMRA · RIYADH · </textPath>
                  </text>
                </motion.svg>
                <span className="absolute inset-0 m-auto h-3 w-3 rounded-full bg-tea" />
              </motion.div>
            </>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 hidden flex-col items-center gap-3 ltr:right-6 rtl:left-6 xl:flex">
        <span className="label text-espresso/50">{t(T.scroll)}</span>
        <span className="relative h-12 w-px overflow-hidden bg-espresso/15">
          <span className="drip absolute inset-0 bg-tea" />
        </span>
      </div>
    </section>
  )
}

function Counter({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref} className="tabular-nums" dir="ltr">
      {v.toFixed(decimals)}
    </span>
  )
}

function Story() {
  const { t } = useLang()
  return (
    <section className="relative overflow-hidden bg-plaster py-28 lg:py-40">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-16">
          <Kicker>{t(T.storyKicker)}</Kicker>
          <h2 className="mt-6 font-display text-4xl leading-[1.12] text-espresso sm:text-5xl">
            <Words text={t(T.storyTitle)} stagger={0.04} />
          </h2>
          <FadeUp delay={0.2}>
            <p className="mt-8 text-lg leading-relaxed text-espresso-soft">{t(T.storyBody1)}</p>
            <p className="mt-5 leading-relaxed text-espresso-soft">{t(T.storyBody2)}</p>
          </FadeUp>
          <div className="mt-14 grid grid-cols-3 border-t border-espresso/15">
            {[
              { n: 17.5, d: 1, l: T.stat1 },
              { n: 3, d: 0, l: T.stat2 },
              { n: 4, d: 0, l: T.stat3 },
            ].map((s, i) => (
              <FadeUp key={i} delay={0.1 * i} className="border-espresso/15 pt-6 ltr:pr-4 rtl:pl-4 [&:not(:first-child)]:ltr:border-l [&:not(:first-child)]:ltr:pl-4 [&:not(:first-child)]:rtl:border-r [&:not(:first-child)]:rtl:pr-4">
                <p className="font-display text-4xl text-tea sm:text-5xl">
                  <Counter to={s.n} decimals={s.d} />
                </p>
                <p className="mt-2 text-sm leading-snug text-espresso-soft">{t(s.l)}</p>
              </FadeUp>
            ))}
          </div>
        </div>
        <div className="relative lg:col-span-6 lg:col-start-7">
          <div className="relative mx-auto aspect-[9/14] w-[78%] max-w-md">
            <ArchReveal src="/images/logo-arch.webp" alt="The JZL Tea logo on a backlit arch" className="h-full" parallax={8} />
          </div>
          <FadeUp delay={0.4} className="absolute -bottom-8 max-w-[15rem] rounded-2xl bg-espresso p-6 text-halo shadow-2xl ltr:left-0 rtl:right-0 sm:ltr:left-4 sm:rtl:right-4">
            <p className="font-[Marhey] text-3xl text-rattan-light" dir="rtl">
              شاي
            </p>
            <p className="mt-2 text-sm leading-relaxed text-halo/80">
              {t({ en: 'Read it right to left: the ش is the glass, the ي is its base.', ar: 'الشين هي الكأس، والياء قاعدته. هكذا وُلد الشعار.' })}
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}

function Signatures() {
  const { t } = useLang()
  const picks = [MENU[0].drinks[0], MENU[0].drinks[1], MENU[1].drinks[2]]
  return (
    <section className="relative bg-plaster pb-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 border-t border-espresso/15 pt-16 md:flex-row md:items-end">
          <div>
            <Kicker>{t(T.signatureKicker)}</Kicker>
            <h2 className="mt-5 font-display text-4xl text-espresso sm:text-5xl">
              <Words text={t(T.signatureTitle)} stagger={0.05} />
            </h2>
          </div>
          <FadeUp>
            <Link to="/menu" className="link-pour inline-flex items-center gap-2 text-tea">
              {t(T.fullMenu)} <ArrowUpRight size={16} className="rtl:-scale-x-100" />
            </Link>
          </FadeUp>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-3">
          {picks.map((d, i) => (
            <FadeUp key={d.id} delay={i * 0.12} className={i === 1 ? 'md:mt-24' : ''}>
              <Link to="/menu" className="group block">
                <div className="relative aspect-[3/4]">
                  <div className="arch absolute inset-0 overflow-hidden bg-linen">
                    <img
                      src={d.img}
                      alt={t(d.name)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    {/* liquid wash in the drink's own colour rises on hover */}
                    <div
                      className="absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 opacity-50 mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100"
                      style={{ background: `linear-gradient(to top, ${d.liquid}, transparent)` }}
                    />
                  </div>
                  <div className="arch halo pointer-events-none absolute -inset-[5px] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <span className="absolute top-6 left-1/2 -translate-x-1/2 rounded-full bg-plaster/90 px-3 py-1 font-display text-sm text-tea backdrop-blur">
                    0{i + 1}
                  </span>
                </div>
                <div className="mt-6 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl text-espresso">{t(d.name)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso-soft">{t(d.note)}</p>
                  </div>
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-espresso/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-tea group-hover:bg-tea group-hover:text-halo rtl:group-hover:-rotate-45">
                    <ArrowUpRight size={16} className="rtl:-scale-x-100" />
                  </span>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

function SpaceTeaser() {
  const { t } = useLang()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const inset = useTransform(scrollYProgress, [0, 1], [12, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [400, 28])
  const clip = useTransform([inset, radius], ([i, r]) => `inset(0% ${i}% 0% ${i}% round ${r}px ${r}px 28px 28px)`)
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1])

  const { scrollYProgress: p2 } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(p2, [0, 1], [80, -80])
  const y2 = useTransform(p2, [0, 1], [160, -120])

  return (
    <section className="relative overflow-hidden bg-plaster py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Kicker>{t(T.spaceKicker)}</Kicker>
            <h2 className="mt-5 font-display text-4xl leading-[1.1] text-espresso sm:text-5xl lg:text-6xl">
              <Words text={t(T.spaceTitle)} stagger={0.05} />
            </h2>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-5 lg:col-start-8 lg:pt-12">
            <p className="text-lg leading-relaxed text-espresso-soft">{t(T.spaceBody)}</p>
            <Link to="/space" className="link-pour mt-6 inline-flex items-center gap-2 text-tea">
              {t(T.seeSpace)} <ArrowUpRight size={16} className="rtl:-scale-x-100" />
            </Link>
          </FadeUp>
        </div>
      </div>

      <div ref={ref} className="container-x mt-16">
        <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10]">
          <motion.img style={{ scale }} src="/images/hall-arches.webp" alt="The arch wall with Arabic verses inside JZL Tea" loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
          <p className="absolute bottom-6 font-display text-2xl text-halo ltr:left-6 rtl:right-6 sm:text-3xl">
            {t({ en: 'The main hall', ar: 'القاعة الرئيسية' })}
          </p>
        </motion.div>
        <div className="relative z-10 -mt-24 grid grid-cols-2 gap-5 px-4 sm:-mt-40 sm:px-16 md:grid-cols-3">
          <motion.div style={{ y: y1 }} className="arch-sm hidden aspect-[3/4] overflow-hidden shadow-2xl md:block">
            <img src="/images/ceiling-pendants.webp" alt="Rattan pendant lamps" loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="arch-sm aspect-[3/4] overflow-hidden shadow-2xl md:translate-y-10">
            <img src="/images/green-teapot.webp" alt="Green tea on a candle warmer" loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: y1 }} className="arch-sm aspect-[3/4] overflow-hidden shadow-2xl">
            <img src="/images/dallah-dates.webp" alt="Saudi coffee dallah with dates" loading="lazy" className="h-full w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function VisitBand() {
  const { t, lang } = useLang()
  const today = openStatus().today
  return (
    <section className="relative overflow-hidden bg-espresso py-28 text-halo lg:py-36">
      <img src="/images/storefront.webp" alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-[0.16]" loading="lazy" />
      <Terrazzo dark opacity={0.3} />
      <div className="container-x relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Kicker light>{t(T.visitKicker)}</Kicker>
          <h2 className="mt-5 font-display text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
            <Words text={t(T.visitTitle)} stagger={0.05} />
          </h2>
          <FadeUp delay={0.15}>
            <p className="mt-8 text-lg text-halo/80">{t(BUSINESS.address)}</p>
            <p className="mt-1 text-halo/55">{t(BUSINESS.building)}</p>
            <p className="mt-6 max-w-md text-halo/70">{t(T.terrace)}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={BUSINESS.maps} target="_blank" rel="noreferrer" className="btn-pour !bg-halo !text-espresso before:!bg-rattan">
                <MapPin size={17} />
                <span>{t(T.directions)}</span>
              </a>
              <a href={`tel:${BUSINESS.phoneIntl}`} className="inline-flex items-center gap-2 rounded-full border border-halo/25 px-6 py-4 transition-colors hover:border-halo hover:bg-halo/10">
                <Phone size={16} /> {t(T.call)}
              </a>
              <a href={BUSINESS.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-halo/25 px-6 py-4 transition-colors hover:border-halo hover:bg-halo/10">
                <MessageCircle size={16} /> {t(T.whatsapp)}
              </a>
            </div>
          </FadeUp>
        </div>
        <FadeUp delay={0.2} className="lg:col-span-5 lg:col-start-8">
          <div className="rounded-[28px] border border-halo/15 bg-espresso/60 p-8 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <p className="font-display text-2xl">{t(T.hoursTitle)}</p>
              <OpenBadge light />
            </div>
            <ul className="mt-6">
              {HOURS.map((h) => {
                const isToday = h.day === today
                return (
                  <li key={h.day} className={`flex items-center justify-between border-b border-halo/10 py-3 ${isToday ? 'text-rattan-light' : 'text-halo/75'}`}>
                    <span className="flex items-center gap-3">
                      {DAY_NAMES[lang][h.day]}
                      {isToday && <span className="label rounded-full bg-tea px-2 py-0.5 text-[0.6rem] text-halo">{t(T.today)}</span>}
                    </span>
                    <TimeRange open={h.open} close={h.close} />
                  </li>
                )
              })}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

export default function Home({ ready }: { ready: boolean }) {
  return (
    <>
      <Hero ready={ready} />
      <PetalBand className="border-y border-espresso/10 bg-plaster text-espresso/70" />
      <Story />
      <Signatures />
      <PoetryWall />
      <SpaceTeaser />
      <VisitBand />
    </>
  )
}
