import { motion } from 'framer-motion'
import { useId } from 'react'

const BODY = 'M74 96 H246 C259 96 264 106 262 124 L256 208 C252 248 228 264 160 264 C92 264 68 248 64 208 L58 124 C56 106 61 96 74 96 Z'

/**
 * Glass teapot on a candle warmer, drawn after the pots JZL serves.
 * The tea inside changes colour and level for whichever drink is selected.
 */
export function Teapot({ color, level = 0.72, mint = false }: { color: string; level?: number; mint?: boolean }) {
  const id = useId().replace(/:/g, '')
  const top = 264 - 160 * level // y of the tea surface
  const glass = '#2E2320'

  return (
    <svg viewBox="0 0 320 340" className="h-full w-full" role="img" aria-label="Glass teapot">
      <defs>
        <clipPath id={`body${id}`}>
          <path d={BODY} />
        </clipPath>
        <linearGradient id={`shine${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.3" />
        </linearGradient>
        <pattern id={`mesh${id}`} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="0.9" fill={glass} opacity="0.35" />
        </pattern>
      </defs>

      {/* steam */}
      <g className="steam" fill="none" stroke={glass} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round">
        <path d="M140 46 C130 34 150 24 140 8" />
        <path d="M160 46 C150 32 172 22 160 4" />
        <path d="M180 46 C170 34 190 24 180 8" />
      </g>

      {/* glass body + tea */}
      <path d={BODY} fill="#ffffff" fillOpacity="0.35" />
      <g clipPath={`url(#body${id})`}>
        <motion.g animate={{ y: top - 140 }} initial={false} transition={{ type: 'spring', stiffness: 60, damping: 14 }}>
          <motion.path
            d="M-40 140 Q -20 132 0 140 T 40 140 T 80 140 T 120 140 T 160 140 T 200 140 T 240 140 T 280 140 T 320 140 T 360 140 T 400 140 V 400 H -40 Z"
            animate={{ fill: color, x: [0, -80] }}
            initial={false}
            transition={{ fill: { duration: 0.9, ease: 'easeInOut' }, x: { duration: 3, repeat: Infinity, ease: 'linear' } }}
          />
        </motion.g>
        {/* infuser */}
        <rect x="122" y="96" width="76" height="104" rx="6" fill={`url(#mesh${id})`} stroke={glass} strokeOpacity="0.55" strokeWidth="1.5" />
        <motion.g animate={{ opacity: mint ? 1 : 0, y: mint ? 0 : 20 }} transition={{ duration: 0.6 }}>
          <path d="M138 180 C134 160 150 150 160 156 C158 170 150 178 138 180 Z" fill="#4E7A3A" />
          <path d="M168 186 C170 166 186 160 192 168 C186 180 178 186 168 186 Z" fill="#5F8C45" />
          <path d="M150 140 C152 124 166 120 170 128 C164 138 158 140 150 140 Z" fill="#4E7A3A" />
        </motion.g>
      </g>
      <path d={BODY} fill={`url(#shine${id})`} />
      <path d={BODY} fill="none" stroke={glass} strokeWidth="2.2" />

      {/* spout */}
      <path d="M64 150 C44 150 30 132 16 98 L24 94 C36 122 48 138 66 138" fill="#fff" fillOpacity="0.4" stroke={glass} strokeWidth="2.2" strokeLinejoin="round" />
      {/* handle */}
      <path d="M260 120 C300 118 306 206 256 212" fill="none" stroke={glass} strokeWidth="9" strokeLinecap="round" strokeOpacity="0.12" />
      <path d="M260 120 C300 118 306 206 256 212" fill="none" stroke={glass} strokeWidth="2.2" strokeLinecap="round" />

      {/* steel lid + knob */}
      <rect x="86" y="80" width="148" height="18" rx="5" fill="#D9D4CC" stroke={glass} strokeWidth="2" />
      <rect x="92" y="83" width="136" height="3" rx="1.5" fill="#fff" opacity="0.7" />
      <circle cx="160" cy="66" r="13" fill="#E4E0DA" stroke={glass} strokeWidth="2" />
      <circle cx="155" cy="61" r="4" fill="#fff" opacity="0.85" />
      <rect x="156" y="76" width="8" height="6" fill={glass} />

      {/* candle warmer */}
      <g stroke={glass} strokeWidth="2" fill="#ffffff" fillOpacity="0.3" strokeLinejoin="round">
        <path d="M84 270 L96 326 H224 L236 270 Z" />
        <path d="M118 270 L124 326 M160 270 V 326 M202 270 L196 326" strokeOpacity="0.35" />
      </g>
      <rect x="142" y="306" width="36" height="14" rx="3" fill="#F4EEE4" stroke={glass} strokeWidth="1.5" />
      <motion.ellipse
        cx="160"
        cy="298"
        rx="4"
        ry="8"
        fill="#F2A93B"
        animate={{ ry: [8, 10, 7.5, 9, 8], opacity: [0.9, 1, 0.85, 1, 0.9] }}
        transition={{ duration: 1.4, repeat: Infinity }}
      />
      <ellipse cx="160" cy="298" rx="14" ry="16" fill="#F2A93B" opacity="0.15" />
    </svg>
  )
}
