import { motion } from 'framer-motion'
import { useId } from 'react'

/**
 * The JZL glyph: the word شاي drawn as a tea glass.
 * Redrawn from the shop sign for the web; swap in the official vector if the client has one.
 * `fill` (0–1) controls how full the glass is, used by the preloader.
 */
export function Mark({
  className = '',
  ink = '#2E2320',
  tea = '#8C1D18',
  fill = 1,
  animateFill = false,
}: {
  className?: string
  ink?: string
  tea?: string
  fill?: number
  animateFill?: boolean
}) {
  const id = useId().replace(/:/g, '')
  // Liquid surface y: 100 = empty, 58 = full
  const surface = 100 - 42 * fill
  return (
    <svg viewBox="0 0 120 124" className={className} aria-hidden="true">
      <defs>
        <clipPath id={`bowl${id}`}>
          <path d="M37 56 C37 86 50 99 64 99 C80 99 91 86 91 56 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#bowl${id})`}>
        {animateFill ? (
          <motion.g initial={{ y: 46 }} animate={{ y: 0 }} transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1], delay: 0.25 }}>
            <motion.path
              d="M0 60 Q 15 54 30 60 T 60 60 T 90 60 T 120 60 T 150 60 T 180 60 V 130 H 0 Z"
              fill={tea}
              animate={{ x: [0, -60] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            />
          </motion.g>
        ) : (
          <path d={`M0 ${surface} Q 30 ${surface - 5} 60 ${surface} T 120 ${surface} V 130 H 0 Z`} fill={tea} />
        )}
      </g>
      <g fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 20 C33 14 38 15 38 24 V 56 C38 86 50 98 64 98 C80 98 90 86 90 58 C90 52 92 49 98 49 H 108" />
      </g>
      <g fill={ink}>
        <circle cx="62" cy="34" r="5" />
        <circle cx="76" cy="34" r="5" />
        <circle cx="69" cy="22" r="5" />
        <circle cx="58" cy="114" r="5" />
        <circle cx="72" cy="114" r="5" />
      </g>
    </svg>
  )
}

export function Wordmark({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Mark className="h-10 w-10" ink={light ? '#FFF3D6' : '#2E2320'} />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.35rem] tracking-[0.12em] ${light ? 'text-halo' : 'text-espresso'}`} dir="ltr">
          JZL TEA
        </span>
        <span className={`mt-1 font-[Marhey] text-[0.8rem] ${light ? 'text-rattan-light' : 'text-tea'}`} dir="rtl">
          شاهي جزل
        </span>
      </span>
    </span>
  )
}
