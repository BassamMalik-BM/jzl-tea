import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLang, CURTAIN_MS } from '../lib/i18n'
import { Mark } from './Mark'

const inOut = [0.76, 0, 0.24, 1] as const

/** First visit of the session: the logo glass steeps, then the room is revealed. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem('jzl-steeped')
    } catch {
      return true
    }
  })
  const { lang } = useLang()

  useEffect(() => {
    if (!show) {
      onDone()
      return
    }
    document.documentElement.style.overflow = 'hidden'
    const t = window.setTimeout(() => {
      setShow(false)
      try {
        sessionStorage.setItem('jzl-steeped', '1')
      } catch {
        /* ignore */
      }
    }, 2300)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = ''
        onDone()
      }}
    >
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-plaster"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 1, ease: inOut }}
          style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="arch halo absolute -inset-x-10 -bottom-10 -top-14 opacity-70" />
            <Mark className="relative h-32 w-32 sm:h-40 sm:w-40" animateFill />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="label mt-16 text-espresso-soft"
          >
            {lang === 'ar' ? 'لحظة، الشاي يتخمّر' : 'Steeping, one moment'}
          </motion.p>
          {/* the red that "spills" upward as the plaster lifts */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-full origin-bottom bg-tea"
            initial={{ scaleY: 0 }}
            exit={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: inOut }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Language switch: a tea-red curtain sweeps across, the text swaps behind it, then it leaves. */
export function LangCurtain() {
  const { switching, lang } = useLang()
  const half = CURTAIN_MS / 2000
  // curtain travels in the reading direction of the language we're leaving
  const fromStart = lang === 'en'
  return (
    <AnimatePresence>
      {switching && (
        <motion.div
          key="curtain"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-tea"
          initial={{ clipPath: fromStart ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: fromStart ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }}
          transition={{ duration: half, ease: inOut }}
        >
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: half * 0.5 }}>
            <Mark className="h-24 w-24" ink="#FFF3D6" tea="#2E2320" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
