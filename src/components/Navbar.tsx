import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../hooks/useTheme'
import ThemeToggle from './ThemeToggle'
import LanguageSelector from './LanguageSelector'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-b border-[var(--color-separator)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-lg font-semibold text-foreground hover:text-muted transition-colors"
        >
          AR
        </button>

        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => scrollTo('tech')}
            className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors"
          >
            {t('nav.tech')}
          </button>
          <button
            onClick={() => scrollTo('projects')}
            className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors"
          >
            {t('nav.projects')}
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="text-xs sm:text-sm text-muted hover:text-foreground transition-colors"
          >
            {t('nav.contact')}
          </button>

          <div className="flex items-center gap-1.5 ml-1 sm:ml-2">
            <LanguageSelector />
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
