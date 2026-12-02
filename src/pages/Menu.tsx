import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { PageHead } from '../components/PageHead'
import { FadeUp } from '../components/Reveal'
import { Teapot } from '../components/Teapot'
import { Terrazzo } from '../components/Terrazzo'
import { MENU, T, type Drink } from '../lib/content'
import { useLang } from '../lib/i18n'
import { VisitBand } from './Home'

const ALL = MENU.flatMap((c) => c.drinks)
const LEVEL: Record<string, number> = { red: 0.74, green: 0.66, qahwa: 0.58 }

export default function Menu() {
  const { t, dir } = useLang()
  const [active, setActive] = useState<Drink>(ALL[0])
  const cat = MENU.find((c) => c.drinks.some((d) => d.id === active.id))!

  return (
    <>
      <PageHead kicker={t(T.menuKicker)} title={t(T.menuTitle)} body={t(T.menuHint)} />

      <section className="relative bg-plaster pb-32">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          {/* sticky teapot */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 z-10 -mx-5 bg-plaster/90 px-5 pb-4 pt-2 backdrop-blur sm:mx-0 sm:px-0 lg:top-28 lg:bg-transparent lg:backdrop-blur-0">
              <div className="relative overflow-hidden rounded-[32px] bg-linen">
                <Terrazzo opacity={0.3} />
                <div className="relative grid grid-cols-[1fr_auto] items-end gap-4 p-5 lg:block lg:p-10">
                  <div className="mx-auto h-44 w-44 sm:h-56 sm:w-56 lg:h-[22rem] lg:w-[22rem]">
                    <Teapot color={active.liquid} level={LEVEL[cat.id]} mint={/mint/.test(active.id + active.name.en.toLowerCase())} />
                  </div>
                  <div className="relative h-32 w-24 lg:absolute lg:top-8 lg:h-40 lg:w-28 ltr:lg:right-8 rtl:lg:left-8">
                    <AnimatePresence mode="popLayout">
                      <motion.div
                        key={active.id}
                        className="arch halo absolute inset-0 overflow-hidden"
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                      >
                        <img src={active.img} alt={t(active.name)} className="h-full w-full object-cover" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
                <div className="relative border-t border-espresso/10 px-6 py-4 lg:px-10">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={active.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="font-display text-xl text-espresso"
                    >
                      {t(active.name)}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* list */}
          <div className="lg:col-span-6 lg:col-start-7">
            {MENU.map((c, ci) => (
              <div key={c.id} className={ci > 0 ? 'mt-20' : ''}>
                <FadeUp>
                  <div className="flex items-baseline gap-4 border-b border-espresso/15 pb-5">
                    <span className="font-display text-sm text-tea" dir="ltr">
                      0{ci + 1}
                    </span>
                    <h2 className="font-display text-4xl text-espresso">{t(c.title)}</h2>
                  </div>
                  <p className="mt-4 max-w-md text-espresso-soft">{t(c.blurb)}</p>
                </FadeUp>
                <ul className="mt-6">
                  {c.drinks.map((d, i) => {
                    const on = d.id === active.id
                    return (
                      <FadeUp key={d.id} delay={i * 0.06}>
                        <li>
                          <button
                            onMouseEnter={() => setActive(d)}
                            onFocus={() => setActive(d)}
                            onClick={() => setActive(d)}
                            className="group relative flex w-full items-center gap-5 border-b border-espresso/10 py-6 text-start"
                            aria-pressed={on}
                          >
                            <span
                              className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 transition-colors duration-500"
                              style={{ borderColor: on ? d.liquid : 'transparent' }}
                            >
                              <span className="absolute inset-0 rounded-full" style={{ background: d.liquid, opacity: on ? 1 : 0.85 }} />
                              <span className="absolute inset-x-0 top-0 h-1/2 bg-white/20" />
                            </span>
                            <span className="flex-1">
                              <span className={`block font-display text-2xl transition-colors duration-300 ${on ? 'text-tea' : 'text-espresso'}`}>{t(d.name)}</span>
                              <span className="mt-1 block text-sm leading-relaxed text-espresso-soft">{t(d.note)}</span>
                            </span>
                            {d.tags?.map((tag) => (
                              <span key={tag.en} className="label hidden shrink-0 rounded-full border border-espresso/15 px-3 py-1 text-[0.6rem] text-espresso-soft sm:inline-block">
                                {t(tag)}
                              </span>
                            ))}
                            <motion.span
                              className="absolute bottom-[-1px] h-px w-full bg-tea ltr:left-0 rtl:right-0"
                              initial={false}
                              animate={{ scaleX: on ? 1 : 0 }}
                              style={{ originX: dir === 'rtl' ? 1 : 0 }}
                              transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                            />
                          </button>
                        </li>
                      </FadeUp>
                    )
                  })}
                </ul>
              </div>
            ))}
            <FadeUp>
              <p className="mt-16 rounded-2xl border border-dashed border-espresso/20 p-6 text-sm text-espresso-soft">{t(T.menuPriceNote)}</p>
            </FadeUp>
          </div>
        </div>
      </section>
      <VisitBand />
    </>
  )
}
