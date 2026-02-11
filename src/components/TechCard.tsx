import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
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
  tech: Technology & { descriptionKey?: string }
  isActive: boolean
  onClick: () => void
  onFlip?: (flipped: boolean) => void
  compact?: boolean
}

const gameComponents: Record<string, React.ComponentType> = {
  React: ReactGame,
  'Node.js': NodeGame,
  Python: PythonGame,
  SQL: SQLGame,
  KNX: KNXGame,
  IoT: IoTGame,
}

const TechCard = ({ tech, isActive, onClick, onFlip, compact = false }: TechCardProps) => {
  const [isFlipped, setIsFlipped] = useState(false)
  const { t } = useTranslation()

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
  const description = tech.descriptionKey ? t(tech.descriptionKey) : tech.description

  return (
    <div
      className="absolute w-full h-full cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
      onClick={onClick}
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        <motion.div
          className="absolute inset-0 backface-hidden rounded-xl overflow-hidden bg-card border border-card-border"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className={`h-full flex flex-col items-center justify-center ${compact ? 'p-3' : 'p-5'}`}>
            <div className={compact ? 'mb-3' : 'mb-4'}>
              <IconComponent
                className={compact ? 'w-7 h-7' : 'w-9 h-9'}
                style={{ color: isActive ? tech.neonColor : 'var(--color-muted)' }}
              />
            </div>

            <h3 className={`font-semibold text-foreground mb-1 ${compact ? 'text-sm' : 'text-base'}`}>
              {tech.name}
            </h3>

            <p className={`text-muted text-center leading-relaxed px-1 ${
              compact ? 'text-[10px] line-clamp-2 mb-3' : 'text-xs line-clamp-3 mb-4'
            }`}>
              {description}
            </p>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleFlip}
              className={`mt-auto ${!isActive ? 'opacity-40' : ''} ${compact ? 'text-xs' : ''}`}
            >
              {compact ? t('tech.play') : t('tech.play_long')}
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-0 backface-hidden rounded-xl overflow-hidden bg-card border border-card-border"
          style={{ rotateY: 180 }}
          animate={{ rotateY: isFlipped ? 0 : 180 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className={`h-full flex flex-col overflow-hidden ${compact ? 'p-2' : 'p-3'}`}>
            <div className="flex justify-between items-center mb-1">
              <h3 className={`font-semibold text-foreground ${compact ? 'text-xs' : 'text-sm'}`}>{tech.name}</h3>
              <button
                onClick={handleFlip}
                className="text-xs text-muted hover:text-foreground transition-colors"
              >
                {t('tech.back')}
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
