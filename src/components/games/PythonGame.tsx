import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const PythonGame = () => {
  const [snake, setSnake] = useState<Array<{ x: number; y: number }>>([{ x: 8, y: 8 }])
  const [food, setFood] = useState({ x: 12, y: 12 })
  const [direction, setDirection] = useState<'up' | 'down' | 'left' | 'right'>('right')
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [gameOver, setGameOver] = useState(false)

  const gridSize = 16
  const cellSize = 10

  useEffect(() => {
    if (!isPlaying || gameOver) return

    const interval = setInterval(() => {
      setSnake((prev) => {
        const head = { ...prev[0] }
        
        switch (direction) {
          case 'up':
            head.y -= 1
            break
          case 'down':
            head.y += 1
            break
          case 'left':
            head.x -= 1
            break
          case 'right':
            head.x += 1
            break
        }

        // Check boundaries
        if (head.x < 0 || head.x >= gridSize || head.y < 0 || head.y >= gridSize) {
          setGameOver(true)
          setIsPlaying(false)
          return prev
        }

        // Check collision with self
        if (prev.some((segment) => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true)
          setIsPlaying(false)
          return prev
        }

        const newSnake = [head, ...prev]

        // Check food collision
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
      if (arrowKeys.includes(e.key)) {
        e.preventDefault()
      }

      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'down') setDirection('up')
          break
        case 'ArrowDown':
          if (direction !== 'up') setDirection('down')
          break
        case 'ArrowLeft':
          if (direction !== 'right') setDirection('left')
          break
        case 'ArrowRight':
          if (direction !== 'left') setDirection('right')
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isPlaying, direction])

  const startGame = () => {
    setSnake([{ x: 8, y: 8 }])
    setFood({ x: 12, y: 12 })
    setDirection('right')
    setScore(0)
    setGameOver(false)
    setIsPlaying(true)
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2">
      <div className="text-center mb-2">
        <h4 className="text-sm font-bold mb-1">Python Snake</h4>
        <p className="text-[10px] text-gray-400 mb-1">Come las frutas rojas sin chocar con los bordes ni contigo mismo. Usa las flechas del teclado.</p>
        {!isPlaying ? (
          <button
            onClick={startGame}
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 rounded-lg text-sm font-semibold transition-colors"
          >
            {gameOver ? 'Jugar de Nuevo' : 'Iniciar Juego'}
          </button>
        ) : (
          <div className="text-sm text-gray-300">
            Puntos: <span className="text-yellow-400">{score}</span>
          </div>
        )}
      </div>

      <div className="relative bg-slate-800 border border-yellow-500/30 rounded-lg p-1">
        <div
          className="relative"
          style={{ width: gridSize * cellSize, height: gridSize * cellSize }}
        >
          {/* Food */}
          <div
            className="absolute bg-red-500 rounded-full"
            style={{
              left: food.x * cellSize,
              top: food.y * cellSize,
              width: cellSize,
              height: cellSize,
            }}
          />

          {/* Snake */}
          {snake.map((segment, index) => (
            <div
              key={index}
              className={`absolute rounded ${
                index === 0 ? 'bg-green-400' : 'bg-green-600'
              }`}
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
          className="mt-2 text-xs text-red-400 font-bold"
        >
          ¡Game Over!
        </motion.div>
      )}
    </div>
  )
}

export default PythonGame
