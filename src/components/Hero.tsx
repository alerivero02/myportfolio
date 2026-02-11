import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from './ui/button'
import { Badge } from './ui/badge'

const techStack = ['React', 'Node.js', 'Python', 'SQL', 'KNX', 'IoT']

const Hero = () => {
  const { t } = useTranslation()

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] bg-blue-500/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full pt-20 sm:pt-24 lg:pt-28 2xl:pt-32 pb-12 sm:pb-16 lg:pb-20 2xl:pb-24">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 2xl:gap-20 items-center">
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 sm:mb-6">{t('hero.badge')}</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground tracking-tight leading-[1.1] mb-3 sm:mb-4"
            >
              {t('hero.name_1')}
              <br />
              {t('hero.name_2')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-muted mb-5 sm:mb-6 max-w-lg"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 mb-8 sm:mb-10"
            >
              <Button onClick={() => scrollTo('tech')} size="lg">
                {t('hero.cta_tech')}
              </Button>
              <Button onClick={() => scrollTo('contact')} variant="outline" size="lg">
                {t('hero.cta_contact')}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-2"
            >
              <span className="text-xs text-muted-foreground uppercase tracking-wider">{t('hero.stack_label')}</span>
              <div className="w-8 h-px bg-[var(--color-separator)]" />
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                  >
                    <Badge variant="outline" className="text-xs">{tech}</Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative">
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-[var(--color-card-border)]">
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
                      fallback.className = 'w-full h-full bg-card flex items-center justify-center text-5xl font-bold text-muted'
                      fallback.textContent = 'AR'
                      parent.appendChild(fallback)
                    }
                  }}
                />
              </div>

              <motion.div
                className="absolute -bottom-6 -left-6 bg-white/95 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-white/[0.08] shadow-md dark:shadow-none rounded-xl px-3 py-2 sm:px-4 sm:py-3 hidden sm:block"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 mb-1">{t('hero.specialty')}</p>
                <p className="text-xs sm:text-sm text-zinc-900 dark:text-white font-medium">{t('hero.specialty_value')}</p>
              </motion.div>

              <motion.div
                className="absolute -top-4 -right-4 bg-white/95 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-white/[0.08] shadow-md dark:shadow-none rounded-xl px-3 py-2 sm:px-4 sm:py-3 hidden sm:block"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-[10px] sm:text-xs text-zinc-600 dark:text-zinc-400">{t('hero.available')}</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center mt-16 sm:mt-24 lg:mt-32 2xl:mt-40"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="text-muted-foreground"
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
