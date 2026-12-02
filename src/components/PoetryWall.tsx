import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { T, VERSES } from '../lib/content'
import { useLang } from '../lib/i18n'
import { Mark } from './Mark'
import { Terrazzo } from './Terrazzo'

const AR_NUM = ['١', '٢', '٣', '٤']

/**
 * The café's arch wall, rebuilt as a pinned horizontal walk.
 * Each verse writes itself in (right to left, as Arabic is written) once its arch reaches the centre.
 */
export function PoetryWall() {
  const { t, dir, lang } = useLang()
  const outer = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [lang])

  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const x = useTransform(smooth, [0, 1], [0, dir === 'rtl' ? dist : -dist])
  const bar = useTransform(smooth, [0, 1], [0, 1])

  return (
    <section ref={outer} className="relative bg-linen" style={{ height: '420vh' }} aria-label={t(T.poetryKicker)}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Terrazzo opacity={0.22} />
        <motion.div ref={track} style={{ x }} className="relative flex w-max items-end gap-[6vw] px-[6vw]">
          {/* intro */}
          <div className="flex w-[80vw] shrink-0 flex-col justify-end pb-[6vh] sm:w-[46vw] lg:w-[34vw]">
            <span className="label inline-flex items-center gap-3 text-tea">
              <span className="h-px w-8 bg-tea" />
              {t(T.poetryKicker)}
            </span>
            <h2 className="mt-6 font-display text-4xl leading-[1.08] text-espresso sm:text-5xl lg:text-6xl">{t(T.poetryTitle)}</h2>
            <p className="mt-6 max-w-sm text-espresso-soft">{t(T.poetryNote)}</p>
            <p className="label mt-10 text-espresso/50">{lang === 'ar' ? 'مرّر للأسفل ←' : 'Keep scrolling →'}</p>
          </div>

          {VERSES.map((v, i) => (
            <Verse key={i} i={i} ar={v.ar} en={v.en} showEn={lang === 'en'} />
          ))}

          {/* the logo arch sits in the middle of the real wall; here it closes the walk */}
          <div className="relative flex h-[66vh] w-[70vw] shrink-0 items-center justify-center sm:w-[36vw] lg:w-[24vw]">
            <div className="arch halo absolute inset-0 bg-[#FBF6EC]" />
            <div className="relative flex flex-col items-center">
              <Mark className="h-28 w-28" />
              <span className="mt-3 font-display text-2xl tracking-[0.12em]" dir="ltr">
                JZL TEA
              </span>
            </div>
          </div>
        </motion.div>

        <div className="container-x absolute inset-x-0 bottom-8">
          <div className="h-px w-full bg-espresso/10">
            <motion.div style={{ scaleX: bar }} className="h-px w-full origin-left bg-tea rtl:origin-right" />
          </div>
        </div>
      </div>
    </section>
  )
}

function Verse({ i, ar, en, showEn }: { i: number; ar: string; en: string; showEn: boolean }) {
  return (
    <motion.div
      className="relative flex h-[66vh] w-[70vw] shrink-0 flex-col items-center justify-center px-6 text-center sm:w-[36vw] lg:w-[24vw]"
      initial="hidden"
      whileInView="shown"
      viewport={{ amount: 0.7, once: true }}
    >
      <motion.div
        className="arch absolute inset-0 bg-[#FBF6EC]"
        variants={{ hidden: { boxShadow: '0 0 0 1px rgba(46,35,32,0.08)' }, shown: { boxShadow: '0 0 0 1px rgba(255,243,214,0.9), 0 0 30px 8px rgba(255,226,160,0.6), 0 0 90px 12px rgba(255,214,140,0.3)' } }}
        transition={{ duration: 1.2 }}
      />
      <span className="relative font-verse text-xl text-tea">{AR_NUM[i]}</span>
      <motion.p
        dir="rtl"
        lang="ar"
        className="relative mt-6 font-verse text-[2rem] font-bold leading-[1.6] text-espresso sm:text-[2.3rem]"
        variants={{ hidden: { clipPath: 'inset(-20% 0% -20% 100%)' }, shown: { clipPath: 'inset(-20% 0% -20% 0%)' } }}
        transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
      >
        {ar}
      </motion.p>
      {showEn && (
        <motion.p
          className="relative mt-6 max-w-[16rem] text-[0.95rem] leading-relaxed text-espresso-soft"
          variants={{ hidden: { opacity: 0, y: 12 }, shown: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.9, delay: 1.4 }}
        >
          {en}
        </motion.p>
      )}
      {/* the three dots of the ش, as a small ornament at the foot of each arch */}
      <motion.span
        className="absolute bottom-10 flex flex-col items-center gap-1"
        variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, delay: 1.8 }}
        aria-hidden
      >
        <span className="h-1.5 w-1.5 rounded-full bg-tea" />
        <span className="flex gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-tea" />
          <span className="h-1.5 w-1.5 rounded-full bg-tea" />
        </span>
      </motion.span>
    </motion.div>
  )
}
