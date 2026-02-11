import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const ReactGame = () => {
  const [components, setComponents] = useState<string[]>([])
  const [target, setTarget] = useState<string>('')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [isPlaying, setIsPlaying] = useState(false)
  const [correctClick, setCorrectClick] = useState(false)
  const [wrongClick, setWrongClick] = useState<string | null>(null)

  const componentNames = ['Button', 'Modal', 'Card', 'Input', 'Navbar', 'Footer', 'Header', 'Sidebar']

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setIsPlaying(false)
    }
  }, [isPlaying, timeLeft])

  const startGame = () => {
    setScore(0)
    setTimeLeft(30)
    setIsPlaying(true)
    setComponents([])
    generateTarget()
  }

  const generateTarget = () => {
    const random = componentNames[Math.floor(Math.random() * componentNames.length)]
    setTarget(random)
  }

  const handleClick = (component: string) => {
    if (!isPlaying) return
    
    if (component === target) {
      setCorrectClick(true)
      setTimeout(() => setCorrectClick(false), 500)
      setScore((prev) => prev + 10)
      generateTarget()
      setComponents((prev) => [...prev, component])
    } else {
      setWrongClick(component)
      setTimeout(() => setWrongClick(null), 500)
      setScore((prev) => Math.max(0, prev - 5))
    }
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2">
      <div className="text-center mb-2">
        <motion.h4
          className="text-sm font-bold mb-1"
          animate={correctClick ? {
            scale: [1, 1.2, 1],
            color: ['#fff', '#10b981', '#fff'],
          } : {}}
          transition={{ duration: 0.5 }}
        >
          Component Matching
        </motion.h4>
        <p className="text-[10px] text-gray-400 mb-1">Encuentra y haz clic en el componente React que se muestra arriba antes de que termine el tiempo.</p>
        {!isPlaying ? (
          <motion.button
            onClick={startGame}
            className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 rounded-lg text-xs font-semibold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Iniciar Juego
          </motion.button>
        ) : (
          <div className="space-y-1">
            <motion.div
              key={target}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-lg font-bold text-blue-400"
            >
              {target}
            </motion.div>
            <div className="text-xs text-gray-300">
              Puntos: <motion.span className="text-yellow-400" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 0.3 }}>{score}</motion.span> | 
              Tiempo: <motion.span 
                className={timeLeft <= 10 ? 'text-red-400' : 'text-gray-300'}
                animate={timeLeft <= 10 ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 0.5, repeat: Infinity }}
              >
                {timeLeft}s
              </motion.span>
            </div>
          </div>
        )}
      </div>

      {isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-2 w-full max-w-xs"
        >
          {componentNames.map((comp, index) => {
            const isTarget = comp === target
            const isWrong = wrongClick === comp
            
            return (
              <motion.button
                key={comp}
                onClick={() => handleClick(comp)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  ...(isTarget ? {
                    boxShadow: [
                      '0 0 0px rgba(59, 130, 246, 0)',
                      '0 0 20px rgba(59, 130, 246, 0.8)',
                      '0 0 0px rgba(59, 130, 246, 0)',
                    ],
                  } : {}),
                }}
                transition={isTarget ? { 
                  duration: 1.5, 
                  repeat: Infinity,
                  opacity: { delay: index * 0.05 },
                  scale: { delay: index * 0.05 },
                } : { delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded-lg text-[11px] font-semibold transition-all relative overflow-hidden ${
                  isTarget
                    ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/50'
                    : isWrong
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-gray-300'
                }`}
              >
                {isTarget && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                )}
                <span className="relative z-10">{comp}</span>
              </motion.button>
            )
          })}
        </motion.div>
      )}

      {components.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-[10px] text-gray-400"
        >
          Componentes: <span className="text-green-400 font-bold">{components.length}</span>
        </motion.div>
      )}
    </div>
  )
}

export default ReactGame
