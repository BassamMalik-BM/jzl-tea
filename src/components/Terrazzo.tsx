// Procedural terrazzo, generated once, matching the speckled floor of the café.

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

function build(seed: number, dark: boolean) {
  const r = rng(seed)
  const size = 420
  const colors = dark
    ? ['#5A443B', '#6E2A22', '#8A6A47', '#3E302B']
    : ['#2E2320', '#8C1D18', '#C4955B', '#C25A2A', '#8A7A6E', '#B9AA97']
  let chips = ''
  for (let i = 0; i < 70; i++) {
    const cx = r() * size
    const cy = r() * size
    const s = 1.5 + r() * (r() > 0.85 ? 9 : 4)
    const n = 5 + Math.floor(r() * 3)
    const pts = Array.from({ length: n }, (_, k) => {
      const ang = (k / n) * Math.PI * 2 + r() * 0.6
      const rad = s * (0.55 + r() * 0.6)
      return `${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`
    }).join(' ')
    const c = colors[Math.floor(r() * colors.length)]
    chips += `<polygon points='${pts}' fill='${c}' opacity='${(0.35 + r() * 0.5).toFixed(2)}'/>`
  }
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>${chips}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const light = build(27, false)
const dark = build(11, true)

export function Terrazzo({ dark: isDark = false, className = '', opacity = 0.32 }: { dark?: boolean; className?: string; opacity?: number }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{ backgroundImage: isDark ? dark : light, opacity }}
    />
  )
}
