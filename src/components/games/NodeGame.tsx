import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const NodeGame = () => {
  const [requests, setRequests] = useState<Array<{ id: number; type: string; x: number }>>([])
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)

  const requestTypes = ['GET', 'POST', 'PUT', 'DELETE']

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      setIsPlaying(false)
    }
  }, [isPlaying, timeLeft])

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      const type = requestTypes[Math.floor(Math.random() * requestTypes.length)]
      const newRequest = {
        id: Date.now(),
        type,
        x: Math.random() * 120,
      }
      setRequests((prev) => [...prev, newRequest])
    }, 1500)

    return () => clearInterval(interval)
  }, [isPlaying])

  const startGame = () => {
    setScore(0)
    setTimeLeft(30)
    setIsPlaying(true)
    setRequests([])
  }

  const handleRequest = (id: number, type: string) => {
    setRequests((prev) => prev.filter((r) => r.id !== id))
    const points = type === 'GET' ? 5 : type === 'POST' ? 10 : type === 'PUT' ? 8 : 7
    setScore((prev) => prev + points)
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-2">
      <div className="text-center mb-2">
        <h4 className="text-sm font-bold mb-1">Server Request Handler</h4>
        <p className="text-[10px] text-gray-400 mb-1">Haz clic en las peticiones HTTP antes de que caigan al fondo. Cada tipo vale distinto.</p>
        {!isPlaying ? (
          <button
            onClick={startGame}
            className="px-3 py-1.5 bg-green-500 hover:bg-green-600 rounded-lg text-xs font-semibold transition-colors"
          >
            Iniciar Servidor
          </button>
        ) : (
          <div className="text-xs text-gray-300">
            Puntos: <span className="text-yellow-400">{score}</span> | Tiempo: <span className="text-red-400">{timeLeft}s</span>
          </div>
        )}
      </div>

      {isPlaying && (
        <div className="relative w-full h-40 bg-slate-800/50 rounded-lg border border-green-500/30 overflow-hidden">
          {requests.map((request) => (
            <motion.div
              key={request.id}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 140, opacity: 1 }}
              transition={{ duration: 3 }}
              onAnimationComplete={() => {
                setRequests((prev) => prev.filter((r) => r.id !== request.id))
                setScore(Math.max(0, score - 3))
              }}
              className="absolute cursor-pointer"
              style={{ left: `${request.x}px` }}
              onClick={() => handleRequest(request.id, request.type)}
            >
              <div
                className={`px-3 py-1 rounded text-xs font-bold ${
                  request.type === 'GET'
                    ? 'bg-blue-500'
                    : request.type === 'POST'
                    ? 'bg-green-500'
                    : request.type === 'PUT'
                    ? 'bg-yellow-500'
                    : 'bg-red-500'
                }`}
              >
                {request.type}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default NodeGame
