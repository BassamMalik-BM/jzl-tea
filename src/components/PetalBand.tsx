import { useLang } from '../lib/i18n'

// The repeating petal pattern from JZL's cup sleeves, as a slow moving divider.
function Petal({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x} ${y})`}
      d="M2 4 C6 4 10 7 13 12 C16 7 20 4 24 4 C25 12 22 20 13 24 C4 20 1 12 2 4 Z M13 12 V 17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  )
}

function Tile() {
  const petals = []
  for (let i = 0; i < 12; i++) {
    petals.push(<Petal key={`a${i}`} x={i * 30} y={2} />)
    petals.push(<Petal key={`b${i}`} x={i * 30 + 15} y={26} />)
  }
  return (
    <svg width="360" height="54" viewBox="0 0 360 54" className="shrink-0" aria-hidden>
      {petals}
    </svg>
  )
}

export function PetalBand({ className = '', speed = 50 }: { className?: string; speed?: number }) {
  const { dir } = useLang()
  return (
    <div className={`relative overflow-hidden py-3 ${className}`} aria-hidden dir="ltr">
      <div
        className="flex w-max"
        style={{ animation: `petals ${speed}s linear infinite ${dir === 'rtl' ? 'reverse' : 'normal'}` }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <Tile key={i} />
        ))}
      </div>
      <style>{`@keyframes petals { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  )
}
