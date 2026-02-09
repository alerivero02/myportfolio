import { useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Technology } from '../types'
import ReactGame from './games/ReactGame'
import NodeGame from './games/NodeGame'
import PythonGame from './games/PythonGame'
import SQLGame from './games/SQLGame'
import KNXGame from './games/KNXGame'
import IoTGame from './games/IoTGame'
import DefaultGame from './games/DefaultGame'

interface TechCardProps {
  tech: Technology
  isActive: boolean
  onClick: () => void
  style?: React.CSSProperties
}

const gameComponents: Record<string, React.ComponentType> = {
  React: ReactGame,
  'Node.js': NodeGame,
  Python: PythonGame,
  SQL: SQLGame,
  KNX: KNXGame,
  IoT: IoTGame,
}

const TechCard = ({ tech, isActive, onClick, style }: TechCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateX = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })

  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isActive) {
      setIsFlipped(!isFlipped)
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isActive) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
    
    const rotateXValue = (mouseY.get() / rect.height) * -15
    const rotateYValue = (mouseX.get() / rect.width) * 15
    
    rotateX.set(rotateXValue)
    rotateY.set(rotateYValue)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
    setIsHovered(false)
  }

  const GameComponent = gameComponents[tech.name] || DefaultGame
  const IconComponent = tech.icon

  return (
    <motion.div
      className="absolute w-full h-full cursor-pointer preserve-3d"
      style={{
        ...style,
        transformStyle: 'preserve-3d',
      }}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      whileHover={isActive ? { scale: 1.05 } : {}}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      <motion.div
        className="relative w-full h-full preserve-3d"
        style={{
          rotateX: isActive && isHovered ? rotateX : 0,
          rotateY: isActive && isHovered ? rotateY : 0,
        }}
      >
        {/* Neon glow effect */}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-2xl blur-xl -z-10"
            style={{
              background: `radial-gradient(circle, ${tech.neonColor}40 0%, transparent 70%)`,
            }}
            animate={{
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        )}

        {/* Front of card - Liquid Glass */}
        <motion.div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: `1px solid rgba(255, 255, 255, 0.18)`,
            boxShadow: isActive
              ? `0 8px 32px rgba(0, 0, 0, 0.37), 
                 0 0 0 1px rgba(255, 255, 255, 0.1) inset,
                 0 0 40px ${tech.neonColor}40`
              : '0 8px 32px rgba(0, 0, 0, 0.37)',
          }}
        >
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: `linear-gradient(135deg, ${tech.neonColor}15 0%, transparent 50%, ${tech.neonColor}15 100%)`,
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
            initial={{ x: '-100%' }}
            animate={isHovered && isActive ? { x: '100%' } : { x: '-100%' }}
            transition={{ duration: 0.8 }}
          />

          {/* Neon border glow */}
          {isActive && (
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                border: `2px solid ${tech.neonColor}`,
                boxShadow: `0 0 20px ${tech.neonColor}60, 0 0 40px ${tech.neonColor}40, inset 0 0 20px ${tech.neonColor}20`,
              }}
              animate={{
                opacity: [0.5, 1, 0.5],
                boxShadow: [
                  `0 0 20px ${tech.neonColor}60, 0 0 40px ${tech.neonColor}40`,
                  `0 0 30px ${tech.neonColor}80, 0 0 60px ${tech.neonColor}60`,
                  `0 0 20px ${tech.neonColor}60, 0 0 40px ${tech.neonColor}40`,
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}

          <div className="relative h-full flex flex-col items-center justify-center p-6 z-10">
            {/* Icon with liquid glass container */}
            <motion.div
              className="relative mb-6"
              animate={isActive ? {
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1],
              } : {}}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Glass container for icon */}
              <div
                className="relative p-6 rounded-2xl"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: `1px solid rgba(255, 255, 255, 0.2)`,
                  boxShadow: `0 8px 32px rgba(0, 0, 0, 0.3), 
                             0 0 0 1px rgba(255, 255, 255, 0.1) inset,
                             0 0 30px ${tech.neonColor}50`,
                }}
              >
                <IconComponent
                  className="w-16 h-16"
                  style={{
                    color: tech.neonColor,
                    filter: `drop-shadow(0 0 10px ${tech.neonColor}) drop-shadow(0 0 20px ${tech.neonColor}80)`,
                  }}
                />
              </div>

              {/* Pulsing glow around icon */}
              {isActive && (
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle, ${tech.neonColor}30 0%, transparent 70%)`,
                  }}
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}
            </motion.div>

            {/* Title */}
            <motion.h3
              className="text-2xl font-bold mb-2 text-white relative"
              style={{
                textShadow: isActive ? `0 0 10px ${tech.neonColor}, 0 0 20px ${tech.neonColor}80` : 'none',
              }}
            >
              {tech.name}
            </motion.h3>

            <p className="text-gray-300 text-center text-sm mb-4 leading-relaxed px-2">
              {tech.description}
            </p>

            {isActive && (
              <motion.button
                onClick={handleFlip}
                className="mt-4 px-6 py-2 rounded-lg text-sm font-semibold relative overflow-hidden group"
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  WebkitBackdropFilter: 'blur(10px)',
                  border: `1px solid rgba(255, 255, 255, 0.2)`,
                  color: 'white',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${tech.neonColor}40, transparent)`,
                  }}
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Ver Minijuego
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Back of card (game) - Liquid Glass */}
        <motion.div
          className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden"
          style={{ rotateY: 180 }}
          animate={{ rotateY: isFlipped ? 0 : 180 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div
            className="h-full p-4 flex flex-col"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: `1px solid rgba(255, 255, 255, 0.18)`,
              boxShadow: `0 8px 32px rgba(0, 0, 0, 0.37), 
                          0 0 0 1px rgba(255, 255, 255, 0.1) inset,
                          0 0 40px ${tech.neonColor}40`,
            }}
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-lg font-bold text-white">{tech.name}</h3>
              <motion.button
                onClick={handleFlip}
                className="text-gray-400 hover:text-white transition-colors flex items-center gap-1"
                whileHover={{ x: -5 }}
              >
                ← Volver
              </motion.button>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <GameComponent />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default TechCard
