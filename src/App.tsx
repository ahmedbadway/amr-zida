import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import type { Page } from './types'

const pageMap = { home: Home, projects: Projects, contact: Contact } as const

// The page lives in the address (#projects), so Back, reload and shared links work.
const pageFromHash = (): Page => {
  const name = window.location.hash.slice(1)
  return name in pageMap ? (name as Page) : 'home'
}

export default function App() {
  const [page, setPage] = useState<Page>(pageFromHash)

  useEffect(() => {
    const sync = () => setPage(pageFromHash())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])

  const navigate = useCallback((target: Page) => {
    if (target === page) return
    history.pushState(null, '', target === 'home' ? window.location.pathname : `#${target}`)
    setPage(target)
    window.scrollTo(0, 0)
  }, [page])

  const PageComponent = pageMap[page]

  return (
    <MotionConfig reducedMotion="user">
    <div style={{ minHeight: '100vh', background: 'var(--color-obsidian)', color: 'var(--color-cream)' }}>
      <Navbar page={page} onNav={navigate} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={page}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <PageComponent onNav={navigate} />
        </motion.div>
      </AnimatePresence>
      <Footer onNav={navigate} />
    </div>
    </MotionConfig>
  )
}
