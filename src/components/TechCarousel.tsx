import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, PanInfo } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import TechCard from './TechCard'
import { technologies } from '../data/technologies'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'

type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'large'

const getBreakpoint = (width: number): Breakpoint => {
  if (width < 640) return 'mobile'
  if (width < 1024) return 'tablet'
  if (width < 1536) return 'desktop'
  return 'large'
}

const carouselConfig: Record<Breakpoint, {
  cardW: number; cardH: number; baseX: number; containerH: number; visibleRange: number; pauseScale: number
}> = {
  mobile:  { cardW: 170, cardH: 230, baseX: 90,  containerH: 300, visibleRange: 1, pauseScale: 1.15 },
  tablet:  { cardW: 210, cardH: 280, baseX: 115, containerH: 360, visibleRange: 2, pauseScale: 1.25 },
  desktop: { cardW: 240, cardH: 320, baseX: 135, containerH: 400, visibleRange: 2, pauseScale: 1.35 },
  large:   { cardW: 300, cardH: 400, baseX: 165, containerH: 480, visibleRange: 2, pauseScale: 1.35 },
}

const TechCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [breakpoint, setBreakpoint] = useState<Breakpoint>('desktop')
  const [isPaused, setIsPaused] = useState(false)
  const { t } = useTranslation()

  const checkSize = useCallback(() => {
    setBreakpoint(getBreakpoint(window.innerWidth))
  }, [])

  useEffect(() => {
    checkSize()
    window.addEventListener('resize', checkSize)
    return () => window.removeEventListener('resize', checkSize)
  }, [checkSize])

  useEffect(() => {
    if (isPaused) return
    const id = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % technologies.length)
    }, 6000)
    return () => clearInterval(id)
  }, [isPaused])

  const goTo = (index: number) => {
    if (index === currentIndex) return
    setCurrentIndex((index + technologies.length) % technologies.length)
  }

  const handleNext = () => goTo(currentIndex + 1)
  const handlePrev = () => goTo(currentIndex - 1)

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (isPaused) return
    if (Math.abs(info.offset.x) > 50) {
      if (info.offset.x > 0) handlePrev()
      else handleNext()
    }
  }

  const total = technologies.length
  const config = carouselConfig[breakpoint]
  const { cardW, cardH, baseX, containerH, visibleRange, pauseScale } = config
  const isMobile = breakpoint === 'mobile'

  return (
    <section id="tech" className="sm:min-h-screen py-12 sm:py-20 lg:py-28 2xl:py-36 px-4 relative">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14 lg:mb-16 2xl:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
            {t('tech.title')}
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-md mx-auto">
            {t('tech.subtitle')}
          </p>
        </motion.div>

        <motion.div
          className="relative w-full max-w-5xl flex items-center justify-center touch-pan-y"
          style={{ perspective: '900px', height: containerH }}
          onPanEnd={handlePanEnd}
        >
          <AnimatePresence>
            {isPaused && (
              <motion.div
                className="absolute inset-0 rounded-2xl z-[5]"
                style={{ background: 'radial-gradient(ellipse at center, transparent 30%, var(--color-overlay) 100%)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            )}
          </AnimatePresence>

          <div className="relative w-full h-full flex items-center justify-center">
            {technologies.map((tech, index) => {
              let distance = index - currentIndex
              if (distance > total / 2) distance -= total
              if (distance < -total / 2) distance += total
              if (Math.abs(distance) > visibleRange) return null

              const isCenter = distance === 0
              const x = distance * baseX
              const absD = Math.abs(distance)

              const scale = isPaused
                ? (isCenter ? pauseScale : absD === 1 ? 0.75 : 0.6)
                : (isCenter ? 1 : absD === 1 ? 0.82 : 0.68)

              const opacity = isPaused
                ? (isCenter ? 1 : 0.25)
                : (isCenter ? 1 : absD === 1 ? 0.75 : 0.5)

              const zIndex = isCenter && isPaused ? 20 : 10 - absD

              const blur = isPaused
                ? (isCenter ? 0 : 10)
                : (isCenter ? 0 : absD === 1 ? 3 : 6)

              return (
                <motion.div
                  key={tech.name}
                  className="absolute"
                  initial={false}
                  animate={{ x, scale, opacity }}
                  transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                  style={{ zIndex, width: cardW, height: cardH, filter: `blur(${blur}px)` }}
                  onClick={() => goTo(index)}
                >
                  <div className="w-full h-full">
                    <TechCard
                      tech={tech}
                      isActive={isCenter}
                      onClick={() => goTo(index)}
                      onFlip={(flipped) => setIsPaused(flipped)}
                      compact={isMobile}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {isMobile && !isPaused && (
          <p className="text-muted-foreground text-xs mt-4 animate-pulse">
            {t('tech.swipe_hint')}
          </p>
        )}

        <div className="flex justify-center gap-2 mt-6 sm:mt-10">
          {technologies.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-6 h-2 bg-foreground'
                  : 'w-2 h-2 bg-muted-foreground/40 hover:bg-muted-foreground'
              }`}
            />
          ))}
        </div>

        <div className="hidden sm:flex justify-center gap-3 mt-6">
          <Button variant="ghost" size="sm" onClick={handlePrev}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            {t('tech.prev')}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleNext}>
            {t('tech.next')}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default TechCarousel
