/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        plaster: '#F4EEE4',
        linen: '#EAE1D2',
        tea: { DEFAULT: '#8C1D18', deep: '#5E120F', glow: '#B8321F' },
        espresso: { DEFAULT: '#2E2320', soft: '#4A3A33' },
        rattan: { DEFAULT: '#C4955B', light: '#E2C49A' },
        ember: '#C25A2A',
        halo: '#FFF3D6',
      },
      fontFamily: {
        display: ['Gloock', 'Marhey', 'serif'],
        sans: ['Figtree', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        verse: ['Amiri', 'serif'],
      },
      letterSpacing: { label: '0.28em' },
    },
  },
  plugins: [],
}
