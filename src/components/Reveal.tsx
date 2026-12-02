import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Glowing arch reveal: the photo rises out of the floor inside an arch mask,
 * then the LED halo switches on around it, like the niches in the café.
 */
export function ArchReveal({
  src,
  alt,
  className = '',
  imgClassName = '',
  glow = true,
  delay = 0,
  parallax = 0,
  priority = false,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  glow?: boolean
  delay?: number
  parallax?: number
  priority?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`])

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.15 }}
    >
      {glow && (
        <motion.div
          className="arch halo absolute -inset-[6px]"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          transition={{ duration: 1.4, delay: delay + 0.9 }}
        />
      )}
      <motion.div
        className="arch relative h-full w-full overflow-hidden bg-linen"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay }}
      >
        <motion.img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          style={{ y }}
          variants={{ hidden: { scale: 1.3 }, shown: { scale: parallax ? 1.12 : 1 } }}
          transition={{ duration: 1.8, ease, delay }}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  )
}

/** Word-by-word rise. Splits on spaces only, so Arabic letters stay joined. */
export function Words({ text, className = '', delay = 0, stagger = 0.06 }: { text: string; className?: string; delay?: number; stagger?: number }) {
  const words = text.split(' ')
  return (
    <motion.span className={className} aria-label={text} initial="hidden" whileInView="shown" viewport={{ once: true }}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: '110%' }, shown: { y: '0%' } }}
            transition={{ duration: 0.9, ease, delay: delay + i * stagger }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export function FadeUp({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  )
}

export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <FadeUp>
      <span className={`label inline-flex items-center gap-3 ${light ? 'text-rattan-light' : 'text-tea'}`}>
        <span className={`h-px w-8 ${light ? 'bg-rattan-light' : 'bg-tea'}`} />
        {children}
      </span>
    </FadeUp>
  )
}

export function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(value, [0, 1], [-distance, distance])
}
