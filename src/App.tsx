import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Header, SmoothScroll } from './components/Layout'
import { LangCurtain, Preloader } from './components/Overlays'
import Home from './pages/Home'
import Menu from './pages/Menu'
import NotFound from './pages/NotFound'
import Space from './pages/Space'
import Visit from './pages/Visit'
import { useLang } from './lib/i18n'

export default function App() {
  const location = useLocation()
  const { lang } = useLang()
  const [ready, setReady] = useState(false)

  return (
    <div className="grain">
      <Preloader onDone={() => setReady(true)} />
      <LangCurtain />
      <SmoothScroll />
      <Header overHero={false} />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5 } }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          className={lang === 'ar' ? 'font-sans' : ''}
        >
          <Routes location={location}>
            <Route path="/" element={<Home ready={ready} />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/space" element={<Space />} />
            <Route path="/visit" element={<Visit />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  )
}
