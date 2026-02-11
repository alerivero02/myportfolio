import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TechCard from './TechCard'
import { technologies } from '../data/technologies'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './ui/button'

const TechCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLarge, setIsLarge] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  // Detect large screens (27"+)
  const checkSize = useCallback(() => {
    setIsLarge(window.innerWidth >= 1536)
  }, [])

  useEffect(() => {
    checkSize()
    window.addEventListener('resize', checkSize)
    return () => window.removeEventListener('resize', checkSize)
  }, [checkSize])

  // Auto-slide (pauses when a card is flipped)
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

  const total = technologies.length

  // Responsive card dimensions
  const cardW = isLarge ? 300 : 210
  const cardH = isLarge ? 400 : 280
  const baseX = isLarge ? 165 : 115

  return (
    <section id="tech" className="min-h-screen py-24 px-4 relative">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tecnologías
          </h2>
          <p className="text-zinc-500 text-lg">
            Explora cada tecnología y juega con los minijuegos interactivos
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative w-full max-w-5xl flex items-center justify-center"
          style={{ perspective: '900px', height: isLarge ? 480 : 360 }}
        >
          {/* Dark overlay when a card is focused */}
          <AnimatePresence>
            {isPaused && (
              <motion.div
                className="absolute inset-0 rounded-2xl z-[5]"
                style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.6) 100%)' }}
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

              if (Math.abs(distance) > 2) return null

              const isCenter = distance === 0
              const x = distance * baseX
              const absD = Math.abs(distance)

              // When paused (card flipped): enlarge active card, blur others heavily
              const scale = isPaused
                ? (isCenter ? 1.35 : absD === 1 ? 0.75 : 0.6)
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
                  style={{ zIndex, width: cardW, height: cardH }}
                  initial={false}
                  animate={{
                    x,
                    scale,
                    opacity,
                    filter: `blur(${blur}px)`,
                  }}
                  transition={{ type: 'spring', stiffness: 200, damping: 24 }}
                  onClick={() => goTo(index)}
                >
                  <div className="w-full h-full">
                    <TechCard tech={tech} isActive={isCenter} onClick={() => goTo(index)} onFlip={(flipped) => setIsPaused(flipped)} />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-10">
          {technologies.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-6 h-2 bg-white'
                  : 'w-2 h-2 bg-zinc-700 hover:bg-zinc-500'
              }`}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-3 mt-6">
          <Button variant="ghost" size="sm" onClick={handlePrev}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Anterior
          </Button>
          <Button variant="ghost" size="sm" onClick={handleNext}>
            Siguiente
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default TechCarousel
