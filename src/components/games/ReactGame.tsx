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
    <div className="w-full h-full flex flex-col items-center justify-center overflow-hidden">
      <div className="text-center mb-1 flex-shrink-0">
        <motion.h4
          className="text-[10px] font-bold mb-0.5"
          animate={correctClick ? { scale: [1, 1.2, 1], color: ['#fff', '#10b981', '#fff'] } : {}}
          transition={{ duration: 0.5 }}
        >
          Component Match
        </motion.h4>
        {!isPlaying ? (
          <motion.button
            onClick={startGame}
            className="px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-[10px] font-semibold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Jugar
          </motion.button>
        ) : (
          <div className="space-y-0.5">
            <motion.div
              key={target}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="text-sm font-bold text-blue-400"
            >
              {target}
            </motion.div>
            <div className="text-[10px] text-gray-300">
              {score}pts | {timeLeft}s
            </div>
          </div>
        )}
      </div>

      {isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 gap-1 w-full"
        >
          {componentNames.map((comp, index) => {
            const isWrong = wrongClick === comp

            return (
              <motion.button
                key={comp}
                onClick={() => handleClick(comp)}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                whileTap={{ scale: 0.95 }}
                className={`p-1 rounded text-[9px] font-semibold transition-all ${
                  isWrong
                    ? 'bg-red-500 text-white'
                    : 'bg-slate-700 hover:bg-slate-600 text-gray-300'
                }`}
              >
                {comp}
              </motion.button>
            )
          })}
        </motion.div>
      )}

      {components.length > 0 && !isPlaying && (
        <div className="mt-1 text-[9px] text-gray-400 flex-shrink-0">
          Encontrados: <span className="text-green-400 font-bold">{components.length}</span>
        </div>
      )}
    </div>
  )
}

export default ReactGame
