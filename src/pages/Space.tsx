import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { PageHead } from '../components/PageHead'
import { GALLERY, T } from '../lib/content'
import { useLang } from '../lib/i18n'
import { VisitBand } from './Home'

export default function Space() {
  const { t, dir } = useLang()
  const [open, setOpen] = useState<number | null>(null)

  const step = useCallback((n: number) => setOpen((o) => (o === null ? o : (o + n + GALLERY.length) % GALLERY.length)), [])

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') step(dir === 'rtl' ? -1 : 1)
      if (e.key === 'ArrowLeft') step(dir === 'rtl' ? 1 : -1)
    }
    window.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open, step, dir])

  return (
    <>
      <PageHead kicker={t(T.spaceKicker)} title={t(T.spacePageTitle)} body={t(T.spacePageBody)} />
      <section className="bg-plaster pb-32">
        <div className="container-x columns-1 gap-6 sm:columns-2 lg:columns-3">
          {GALLERY.map((g, i) => (
            <motion.button
              key={g.src}
              onClick={() => setOpen(i)}
              className="group relative mb-6 block w-full break-inside-avoid text-start"
              aria-label={t(g.caption)}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div
                className={`relative overflow-hidden bg-linen ${g.tall ? 'arch' : 'rounded-[22px]'}`}
                variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
                transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1], delay: (i % 3) * 0.1 }}
              >
                <motion.img
                  src={g.src}
                  alt={t(g.caption)}
                  loading="lazy"
                  variants={{ hidden: { scale: 1.25 }, shown: { scale: 1 } }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.1 }}
                  className="block w-full transition-[filter] duration-700 group-hover:brightness-[1.06]"
                />
              </motion.div>
              <span className="mt-3 flex items-center justify-between text-sm text-espresso-soft">
                <span>{t(g.caption)}</span>
                <span className="font-display text-tea" dir="ltr">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-espresso/95 text-halo backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <div className="container-x flex h-20 items-center justify-between">
              <span className="font-display text-lg tabular-nums" dir="ltr">
                {String(open + 1).padStart(2, '0')} / {String(GALLERY.length).padStart(2, '0')}
              </span>
              <button className="flex h-11 w-11 items-center justify-center rounded-full border border-halo/30" aria-label="Close" onClick={() => setOpen(null)}>
                <X size={18} />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.figure
                  key={open}
                  initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex max-h-full flex-col items-center"
                >
                  <img src={GALLERY[open].src} alt={t(GALLERY[open].caption)} className="max-h-[74vh] w-auto rounded-2xl object-contain" />
                  <figcaption className="mt-4 font-display text-xl">{t(GALLERY[open].caption)}</figcaption>
                </motion.figure>
              </AnimatePresence>
              <button onClick={() => step(-1)} className="absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-halo/30 hover:bg-halo hover:text-espresso ltr:left-4 rtl:right-4" aria-label="Previous">
                <ChevronLeft size={20} className="rtl:-scale-x-100" />
              </button>
              <button onClick={() => step(1)} className="absolute top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-halo/30 hover:bg-halo hover:text-espresso ltr:right-4 rtl:left-4" aria-label="Next">
                <ChevronRight size={20} className="rtl:-scale-x-100" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <VisitBand />
    </>
  )
}
