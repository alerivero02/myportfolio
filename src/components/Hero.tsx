import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Button } from './ui/button'
import { Badge } from './ui/badge'

const techStack = ['React', 'Node.js', 'Python', 'SQL', 'KNX', 'IoT']

const Hero = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Single subtle decorative element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column — Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-6">Full Stack Developer</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-4"
            >
              Alexander
              <br />
              Rivero Molina
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-zinc-400 mb-6 max-w-lg"
            >
              System Integrator especializado en desarrollo web y domótica.
              Construyo experiencias digitales con código limpio y diseño funcional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Button onClick={() => scrollTo('tech')} size="lg">
                Ver Tecnologías
              </Button>
              <Button onClick={() => scrollTo('contact')} variant="outline" size="lg">
                Contactar
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-2"
            >
              <span className="text-xs text-zinc-600 uppercase tracking-wider">Stack</span>
              <div className="w-8 h-px bg-white/10" />
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                  >
                    <Badge variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right column — Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              {/* Profile image */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-white/10">
                <img
                  src="/profile.png"
                  alt="Alexander Rivero Molina"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      const fallback = document.createElement('div')
                      fallback.className =
                        'w-full h-full bg-zinc-900 flex items-center justify-center text-5xl font-bold text-zinc-600'
                      fallback.textContent = 'AR'
                      parent.appendChild(fallback)
                    }
                  }}
                />
              </div>

              {/* Floating tech card */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-zinc-900/90 backdrop-blur-sm border border-white/[0.08] rounded-xl px-4 py-3"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-xs text-zinc-500 mb-1">Especialidad</p>
                <p className="text-sm text-white font-medium">Frontend &middot; React</p>
              </motion.div>

              {/* Floating status indicator */}
              <motion.div
                className="absolute -top-4 -right-4 bg-zinc-900/90 backdrop-blur-sm border border-white/[0.08] rounded-xl px-4 py-3"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-xs text-zinc-400">Disponible</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-zinc-600"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
