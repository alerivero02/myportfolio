import { useState, useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import TechCard from './TechCard'
import { technologies } from '../data/technologies'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const TechCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoRotating, setIsAutoRotating] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [showDebug, setShowDebug] = useState(true)
  const intervalRef = useRef<number | null>(null)
  const rotationIntervalRef = useRef<number | null>(null)
  
  const rotation = useMotionValue(0)
  const smoothRotation = useSpring(rotation, { stiffness: 100, damping: 50 })

  useEffect(() => {
    if (isAutoRotating && !isHovered) {
      rotationIntervalRef.current = setInterval(() => {
        rotation.set(rotation.get() + 0.2)
      }, 16)

      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % technologies.length)
      }, 4000)

      return () => {
        if (rotationIntervalRef.current) clearInterval(rotationIntervalRef.current)
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
    } else {
      if (rotationIntervalRef.current) clearInterval(rotationIntervalRef.current)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isAutoRotating, isHovered, rotation])

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % technologies.length)
    setIsAutoRotating(false)
    rotation.set(rotation.get() + 60)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + technologies.length) % technologies.length)
    setIsAutoRotating(false)
    rotation.set(rotation.get() - 60)
  }

  const handleCardClick = (index: number) => {
    const diff = index - currentIndex
    const normalizedDiff = diff > technologies.length / 2 
      ? diff - technologies.length 
      : diff < -technologies.length / 2 
      ? diff + technologies.length 
      : diff
      
    setCurrentIndex(index)
    setIsAutoRotating(false)
    rotation.set(rotation.get() + normalizedDiff * 60)
  }

  // Dimensiones ajustadas
  const cardWidth = 260
  const cardHeight = 312
  const radius = 250
  const totalCards = technologies.length
  const angleStep = 360 / totalCards

  return (
    <section 
      className="min-h-screen py-20 px-4 relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent" />
      <motion.div
        className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="container mx-auto relative z-10">
        <div className="absolute top-4 right-4 z-50">
          <button
            onClick={() => setShowDebug(!showDebug)}
            className="px-3 py-1 bg-blue-500/20 hover:bg-blue-500/30 rounded text-xs text-white border border-blue-500/30 backdrop-blur-sm"
          >
            {showDebug ? 'Ocultar' : 'Mostrar'} Debug
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-4 relative inline-block"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-[gradient_5s_ease_infinite]">
              Mis Tecnologías
            </span>
            <motion.span
              className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
            />
          </motion.h2>
          <motion.p
            className="text-gray-400 text-lg"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Explora cada tecnología y juega con los minijuegos interactivos
          </motion.p>
        </motion.div>

        {/* 3D Ring Carousel - CORREGIDO COMPLETAMENTE */}
        <div className="relative w-full h-[650px] flex items-center justify-center perspective-1000">
          {/* Debug: Ring circle */}
          {showDebug && (
            <div
              className="absolute border-2 border-blue-500/50 rounded-full pointer-events-none z-0"
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                boxShadow: '0 0 20px rgba(59, 130, 246, 0.3)',
              }}
            />
          )}

          {/* Debug: Center point */}
          {showDebug && (
            <div
              className="absolute w-6 h-6 bg-red-500 rounded-full pointer-events-none z-50 border-2 border-white"
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                boxShadow: '0 0 10px rgba(239, 68, 68, 0.8)',
              }}
            />
          )}

          {/* 3D Scene Container - CORREGIDO */}
          <div
            className="relative preserve-3d"
            style={{
              width: `${radius * 2 + cardWidth * 2}px`,
              height: `${radius * 2 + cardHeight * 2}px`,
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              perspective: '1200px',
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Rotating Ring Container */}
            <motion.div
              className="absolute preserve-3d"
              style={{
                width: '100%',
                height: '100%',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                transformStyle: 'preserve-3d',
                rotateY: smoothRotation,
              }}
            >
              {technologies.map((tech, index) => {
                // Calcular ángulo base de la card
                const baseAngle = angleStep * index
                // Calcular offset basado en la card activa
                const offsetAngle = angleStep * currentIndex
                // Ángulo relativo al frente
                const relativeAngle = baseAngle - offsetAngle
                const radian = (relativeAngle * Math.PI) / 180
                
                // Posición 3D en el anillo (X y Z, NO Y)
                const x = Math.sin(radian) * radius
                const z = Math.cos(radian) * radius
                
                // Rotación de la card para mirar hacia afuera
                const cardRotateY = -relativeAngle
                
                const isActive = index === currentIndex
                const angleDistance = Math.abs(relativeAngle)
                const normalizedDistance = angleDistance > 180 ? 360 - angleDistance : angleDistance
                
                // Opacidad y escala más consistentes
                const opacity = isActive ? 1 : Math.max(0.6, 1 - normalizedDistance / 150)
                const scale = isActive ? 1 : Math.max(0.75, 1 - normalizedDistance / 300)

                return (
                  <motion.div
                    key={`card-${tech.name}-${index}`}
                    className="absolute preserve-3d"
                    style={{
                      left: '50%',
                      top: '50%',
                      width: `${cardWidth}px`,
                      height: `${cardHeight}px`,
                      marginLeft: `-${cardWidth / 2}px`,
                      marginTop: `-${cardHeight / 2}px`,
                      // CORRECCIÓN: Usar translate3d con X, Y=0, Z para anillo horizontal
                      transform: `translate3d(${x}px, 0px, ${z}px) rotateY(${cardRotateY}deg) scale(${scale})`,
                      opacity,
                      transformStyle: 'preserve-3d',
                      zIndex: isActive ? 10 : 5 - Math.floor(normalizedDistance / 60),
                    }}
                    transition={{ duration: 0.8, ease: 'easeInOut' }}
                  >
                    {showDebug && (
                      <>
                        <div className="absolute -top-3 -left-3 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-xs font-bold text-white pointer-events-none z-50 border-2 border-white shadow-lg">
                          {index}
                        </div>
                        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 text-xs text-blue-400 whitespace-nowrap pointer-events-none font-mono bg-slate-900/80 px-2 py-1 rounded border border-blue-500/30">
                          {Math.round(relativeAngle)}°
                        </div>
                        <div className="absolute top-0 right-0 text-[10px] text-yellow-400 pointer-events-none bg-slate-900/80 px-1 py-0.5 rounded font-mono">
                          X:{Math.round(x)} Z:{Math.round(z)}
                        </div>
                      </>
                    )}

                    <TechCard
                      tech={tech}
                      isActive={isActive}
                      onClick={() => handleCardClick(index)}
                    />
                  </motion.div>
                )
              })}

              {/* Debug: Connection lines - CORREGIDO */}
              {showDebug && (
                <svg
                  className="absolute pointer-events-none z-10"
                  style={{
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: `${radius * 2 + cardWidth * 2}px`,
                    height: `${radius * 2 + cardHeight * 2}px`,
                  }}
                >
                  {technologies.map((_, index) => {
                    const baseAngle = angleStep * index
                    const offsetAngle = angleStep * currentIndex
                    const relativeAngle = baseAngle - offsetAngle
                    const radian = (relativeAngle * Math.PI) / 180
                    const x = Math.sin(radian) * radius
                    const z = Math.cos(radian) * radius
                    const centerX = (radius * 2 + cardWidth * 2) / 2
                    const centerY = (radius * 2 + cardHeight * 2) / 2
                    
                    // Proyección 2D de coordenadas 3D para SVG
                    // En SVG, Y aumenta hacia abajo, así que invertimos Z
                    const svgX = centerX + x
                    const svgY = centerY - z * 0.5 // Factor de perspectiva
                    
                    return (
                      <line
                        key={`line-${index}`}
                        x1={centerX}
                        y1={centerY}
                        x2={svgX}
                        y2={svgY}
                        stroke="rgba(59, 130, 246, 0.4)"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                      />
                    )
                  })}
                </svg>
              )}
            </motion.div>
          </div>
        </div>

        {/* Debug Info Panel */}
        {showDebug && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-4 bg-slate-800/90 backdrop-blur-sm rounded-lg border border-white/20 max-w-2xl mx-auto text-xs text-gray-300"
          >
            <div className="grid grid-cols-3 gap-4 mb-2">
              <div className="text-blue-400 font-semibold">Configuración</div>
              <div className="text-blue-400 font-semibold">Estado</div>
              <div className="text-blue-400 font-semibold">Posiciones</div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <div>Radio: <span className="text-yellow-400">{radius}px</span></div>
                <div>Card Size: <span className="text-yellow-400">{cardWidth}x{cardHeight}px</span></div>
                <div>Total Cards: <span className="text-yellow-400">{totalCards}</span></div>
                <div>Ángulo: <span className="text-yellow-400">{angleStep.toFixed(1)}°</span></div>
              </div>
              <div className="space-y-1">
                <div>Card activa: <span className="text-green-400">{currentIndex}</span></div>
                <div>Rotación Y: <span className="text-green-400">{Math.round(rotation.get())}°</span></div>
                <div>Auto-rotando: <span className={isAutoRotating ? 'text-green-400' : 'text-red-400'}>{isAutoRotating ? 'Sí' : 'No'}</span></div>
              </div>
              <div className="space-y-1 text-[10px]">
                {technologies.map((_, index) => {
                  const baseAngle = angleStep * index
                  const offsetAngle = angleStep * currentIndex
                  const relativeAngle = baseAngle - offsetAngle
                  const radian = (relativeAngle * Math.PI) / 180
                  const x = Math.sin(radian) * radius
                  const z = Math.cos(radian) * radius
                  return (
                    <div key={index} className={index === currentIndex ? 'text-green-400' : ''}>
                      {index}: X:{Math.round(x)} Z:{Math.round(z)} {Math.round(relativeAngle)}°
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation Dots */}
        <motion.div
          className="flex justify-center gap-3 mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {technologies.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => handleCardClick(index)}
              className={`relative rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-blue-500'
                  : 'bg-gray-600 hover:bg-gray-500'
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              initial={{ width: 12, height: 12 }}
              animate={{
                width: index === currentIndex ? 32 : 12,
                height: 12,
              }}
              transition={{ duration: 0.3 }}
            >
              {index === currentIndex && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-blue-400"
                  layoutId="activeDot"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-8">
          <motion.button
            onClick={handlePrev}
            className="group relative px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-all duration-300 border border-white/20 hover:border-white/40 overflow-hidden"
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative flex items-center gap-2">
              <ChevronLeft className="w-5 h-5" />
              Anterior
            </span>
          </motion.button>
          
          <motion.button
            onClick={handleNext}
            className="group relative px-6 py-3 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-all duration-300 border border-white/20 hover:border-white/40 overflow-hidden"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative flex items-center gap-2">
              Siguiente
              <ChevronRight className="w-5 h-5" />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  )
}

export default TechCarousel
