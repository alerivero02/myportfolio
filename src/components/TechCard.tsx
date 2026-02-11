import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Technology } from '../types'
import { Button } from './ui/button'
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
  onFlip?: (flipped: boolean) => void
}

const gameComponents: Record<string, React.ComponentType> = {
  React: ReactGame,
  'Node.js': NodeGame,
  Python: PythonGame,
  SQL: SQLGame,
  KNX: KNXGame,
  IoT: IoTGame,
}

const TechCard = ({ tech, isActive, onClick, onFlip }: TechCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false)

  // Reset flip when the card is no longer active (carousel moved)
  useEffect(() => {
    if (!isActive && isFlipped) {
      setIsFlipped(false)
      onFlip?.(false)
    }
  }, [isActive])

  const handleFlip = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isActive) {
      const newFlipped = !isFlipped
      setIsFlipped(newFlipped)
      onFlip?.(newFlipped)
    }
  }

  const GameComponent = gameComponents[tech.name] || DefaultGame
  const IconComponent = tech.icon

  return (
    <div
      className="absolute w-full h-full cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
      onClick={onClick}
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {/* Front */}
        <motion.div
          className="absolute inset-0 backface-hidden rounded-xl overflow-hidden bg-white/[0.03] border border-white/[0.08]"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="h-full flex flex-col items-center justify-center p-5">
            {/* Icon */}
            <div className="mb-4">
              <IconComponent
                className="w-9 h-9"
                style={{ color: isActive ? tech.neonColor : '#a1a1aa' }}
              />
            </div>

            {/* Title */}
            <h3 className="text-base font-semibold text-white mb-1">
              {tech.name}
            </h3>

            <p className="text-zinc-500 text-center text-xs mb-4 leading-relaxed px-1 line-clamp-3">
              {tech.description}
            </p>

            {/* Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleFlip}
              className={`mt-auto ${!isActive ? 'opacity-40' : ''}`}
            >
              Ver Minijuego →
            </Button>
          </div>
        </motion.div>

        {/* Back (game) */}
        <motion.div
          className="absolute inset-0 backface-hidden rounded-xl overflow-hidden bg-white/[0.03] border border-white/[0.08]"
          style={{ rotateY: 180 }}
          animate={{ rotateY: isFlipped ? 0 : 180 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="h-full p-3 flex flex-col overflow-hidden">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-semibold text-white">{tech.name}</h3>
              <button
                onClick={handleFlip}
                className="text-xs text-zinc-500 hover:text-white transition-colors"
              >
                ← Volver
              </button>
            </div>
            <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden">
              <GameComponent />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default TechCard
