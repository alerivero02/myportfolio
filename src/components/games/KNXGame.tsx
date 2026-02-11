import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const KNXGame = () => {
  const [lights, setLights] = useState([
    { id: 1, room: 'Sala', on: false },
    { id: 2, room: 'Cocina', on: false },
    { id: 3, room: 'Dorm.', on: false },
    { id: 4, room: 'Baño', on: false },
  ])
  const [target, setTarget] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)

  const generateTarget = () => {
    const count = Math.min(level + 1, lights.length)
    const shuffled = [...lights].sort(() => Math.random() - 0.5)
    const newTarget = shuffled.slice(0, count).map((l) => l.id)
    setTarget(newTarget)
    setLights(lights.map((l) => ({ ...l, on: false })))
  }

  useEffect(() => {
    generateTarget()
  }, [])

  const toggleLight = (id: number) => {
    setLights((prev) => prev.map((l) => (l.id === id ? { ...l, on: !l.on } : l)))
  }

  const checkSolution = () => {
    setLights((currentLights) => {
      const current = currentLights.filter((l) => l.on).map((l) => l.id).sort()
      const targetSorted = [...target].sort()
      if (JSON.stringify(current) === JSON.stringify(targetSorted)) {
        setScore((prev) => prev + 30)
        setLevel((prev) => prev + 1)
        setTimeout(() => generateTarget(), 500)
      } else {
        setScore((prev) => Math.max(0, prev - 10))
      }
      return currentLights
    })
  }

  return (
    <div className="w-full h-full flex flex-col items-center overflow-hidden">
      <div className="text-center mb-1 flex-shrink-0">
        <div className="text-[10px] text-gray-300 mb-0.5">
          Nv.<span className="text-purple-400">{level}</span> | <span className="text-yellow-400">{score}</span>pts
        </div>
      </div>

      <div className="w-full space-y-1.5 flex-1 min-h-0">
        {/* Target Pattern */}
        <div className="bg-slate-800 p-1.5 rounded border border-purple-500/30">
          <div className="text-[9px] text-gray-400 mb-0.5">Patrón:</div>
          <div className="flex gap-1.5 justify-center">
            {lights.map((light) => (
              <div
                key={light.id}
                className={`w-5 h-5 rounded-full border-2 ${
                  target.includes(light.id)
                    ? 'bg-yellow-400 border-yellow-400'
                    : 'bg-slate-700 border-slate-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Light Controls */}
        <div className="grid grid-cols-2 gap-1">
          {lights.map((light) => (
            <motion.button
              key={light.id}
              onClick={() => toggleLight(light.id)}
              whileTap={{ scale: 0.95 }}
              className={`p-1.5 rounded border-2 transition-all ${
                light.on
                  ? 'bg-yellow-500/20 border-yellow-500'
                  : 'bg-slate-700 border-slate-600'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full mx-auto mb-0.5 ${
                  light.on ? 'bg-yellow-400 shadow-md shadow-yellow-400/50' : 'bg-slate-600'
                }`}
              />
              <div className="text-[8px] text-gray-300">{light.room}</div>
            </motion.button>
          ))}
        </div>

        {/* Check Button */}
        <motion.button
          onClick={checkSolution}
          whileTap={{ scale: 0.95 }}
          className="w-full px-2 py-1 bg-purple-500 hover:bg-purple-600 rounded text-[10px] font-semibold transition-colors"
        >
          Verificar
        </motion.button>
      </div>
    </div>
  )
}

export default KNXGame
