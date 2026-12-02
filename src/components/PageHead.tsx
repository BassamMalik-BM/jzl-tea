import { motion } from 'framer-motion'
import { Mark } from './Mark'
import { PetalBand } from './PetalBand'
import { Words } from './Reveal'
import { Terrazzo } from './Terrazzo'
import { useLang } from '../lib/i18n'

/** Inner-page header: a single glowing arch frames the title. */
export function PageHead({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  const { lang } = useLang()
  return (
    <section className="relative overflow-hidden bg-plaster pt-36 lg:pt-44">
      <Terrazzo opacity={0.26} />
      <motion.div
        className="arch halo pointer-events-none absolute bottom-0 left-1/2 top-24 w-[min(560px,86vw)] -translate-x-1/2 bg-[#FBF6EC]"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1] }}
      />
      <div className="container-x relative text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-col items-center">
          <Mark className="h-12 w-12" />
          <span className="label mt-5 text-tea">{kicker}</span>
        </motion.div>
        <h1
          key={lang + title}
          className="mx-auto mt-6 max-w-3xl font-display text-[2.7rem] leading-[1.1] text-espresso sm:text-6xl lg:text-7xl"
        >
          <Words text={title} delay={0.6} stagger={0.06} />
        </h1>
        {body && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} className="mx-auto mt-6 max-w-lg text-espresso-soft">
            {body}
          </motion.p>
        )}
      </div>
      <PetalBand className="relative z-10 mt-16 border-y border-espresso/10 bg-plaster text-espresso/50" speed={60} />
    </section>
  )
}
