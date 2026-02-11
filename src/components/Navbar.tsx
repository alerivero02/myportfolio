import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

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
          ? 'bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-lg font-semibold text-white hover:text-zinc-300 transition-colors"
        >
          AR
        </button>

        <div className="flex items-center gap-8">
          <button
            onClick={() => scrollTo('tech')}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Tecnologías
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="text-sm text-zinc-400 hover:text-white transition-colors"
          >
            Contacto
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
