import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const PythonGame = () => {
  const [snake, setSnake] = useState<Array<{ x: number; y: number }>>([{ x: 6, y: 6 }])
  const [food, setFood] = useState({ x: 9, y: 9 })
  const [direction, setDirection] = useState<'up' | 'down' | 'left' | 'right'>('right')
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [cellSize, setCellSize] = useState(8)
  const containerRef = useRef<HTMLDivElement>(null)

  const gridSize = 14

  // Dynamically compute cell size based on available space
  useEffect(() => {
    const measure = () => {
      if (!containerRef.current) return
      const parent = containerRef.current.parentElement
      if (!parent) return
      const available = Math.min(parent.clientWidth - 16, parent.clientHeight - 70)
      setCellSize(Math.max(5, Math.floor(available / gridSize)))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = { ...prev[0] }

        switch (direction) {
          case 'up': head.y -= 1; break
          case 'down': head.y += 1; break
          case 'left': head.x -= 1; break
          case 'right': head.x += 1; break
        }

        if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
          setGameOver(true)
          setIsPlaying(false)
          return prev
        }

        if (prev.some((segment) => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true)
          setIsPlaying(false)
          return prev
        }

        const newSnake = [head, ...prev]

        if (head.x === food.x && head.y === food.y) {
          setScore((prev) => prev + 10)
          setFood({
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize),
          })
        } else {
          newSnake.pop()
        }

        return newSnake
      })
    }, 200)

    return () => clearInterval(interval)
  }, [isPlaying, direction, food, score, gameOver])

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isPlaying) return
      const arrowKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']
      if (arrowKeys.includes(e.key)) e.preventDefault()

      switch (e.key) {
        case 'ArrowUp': if (direction !== 'down') setDirection('up'); break
        case 'ArrowDown': if (direction !== 'up') setDirection('down'); break
        case 'ArrowLeft': if (direction !== 'right') setDirection('left'); break
        case 'ArrowRight': if (direction !== 'left') setDirection('right'); break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isPlaying, direction])

  const startGame = () => {
    setSnake([{ x: 6, y: 6 }])
    setFood({ x: 9, y: 9 })
    setDirection('right')
    setScore(0)
    setGameOver(false)
    setIsPlaying(true)
  }

  return (
    <div ref={containerRef} className="w-full h-full flex flex-col items-center justify-center overflow-hidden">
      <div className="text-center mb-1 flex-shrink-0">
        {!isPlaying ? (
          <>
            <p className="text-[9px] text-gray-400 mb-1 px-1 line-clamp-2">Usa las flechas del teclado</p>
            <button
              onClick={startGame}
              className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 rounded text-[10px] font-semibold transition-colors"
            >
              {gameOver ? 'Reiniciar' : 'Jugar'}
            </button>
          </>
        ) : (
          <div className="text-[10px] text-gray-300">
            Puntos: <span className="text-yellow-400">{score}</span>
          </div>
        )}
      </div>

      <div className="relative bg-slate-800 border border-yellow-500/30 rounded p-0.5 flex-shrink-0">
        <div
          className="relative"
          style={{ width: gridSize * cellSize, height: gridSize * cellSize }}
        >
          <div
            className="absolute bg-red-500 rounded-full"
            style={{
              left: food.x * cellSize,
              top: food.y * cellSize,
              width: cellSize,
              height: cellSize,
            }}
          />
          {snake.map((segment, index) => (
            <div
              key={index}
              className={`absolute rounded-sm ${index === 0 ? 'bg-green-400' : 'bg-green-600'}`}
              style={{
                left: segment.x * cellSize,
                top: segment.y * cellSize,
                width: cellSize,
                height: cellSize,
              }}
            />
          ))}
        </div>
      </div>

      {gameOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-1 text-[10px] text-red-400 font-bold flex-shrink-0"
        >
          Game Over!
        </motion.div>
      )}
    </div>
  )
}

export default PythonGame
