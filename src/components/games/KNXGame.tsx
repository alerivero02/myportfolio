import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const KNXGame = () => {
  const [lights, setLights] = useState([
    { id: 1, room: 'Sala', on: false },
    { id: 2, room: 'Cocina', on: false },
    { id: 3, room: 'Dormitorio', on: false },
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
    <div className="w-full h-full flex flex-col items-center justify-center p-2">
      <div className="text-center mb-2">
        <h4 className="text-sm font-bold mb-1">KNX Light Control</h4>
        <p className="text-[10px] text-gray-400 mb-1">Reproduce el patrón de luces encendiendo las habitaciones correctas.</p>
        <div className="text-xs text-gray-300 mb-1">
          Nivel: <span className="text-purple-400">{level}</span> | Puntos: <span className="text-yellow-400">{score}</span>
        </div>
        <button
          onClick={generateTarget}
          className="px-2 py-0.5 bg-purple-500/20 hover:bg-purple-500/30 rounded text-[10px] border border-purple-500/30 transition-colors"
        >
          Nuevo Patrón
        </button>
      </div>

      <div className="w-full max-w-xs space-y-2">
        {/* Target Pattern */}
        <div className="bg-slate-800 p-2 rounded-lg border border-purple-500/30">
          <div className="text-[10px] text-gray-400 mb-1">Patrón objetivo:</div>
          <div className="flex gap-1.5 justify-center">
            {lights.map((light) => (
              <div
                key={light.id}
                className={`w-6 h-6 rounded-full border-2 ${
                  target.includes(light.id)
                    ? 'bg-yellow-400 border-yellow-400'
                    : 'bg-slate-700 border-slate-600'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Light Controls */}
        <div className="grid grid-cols-2 gap-2">
          {lights.map((light) => (
            <motion.button
              key={light.id}
              onClick={() => toggleLight(light.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-lg border-2 transition-all ${
                light.on
                  ? 'bg-yellow-500/20 border-yellow-500'
                  : 'bg-slate-700 border-slate-600'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full mx-auto mb-1 ${
                  light.on ? 'bg-yellow-400 shadow-lg shadow-yellow-400/50' : 'bg-slate-600'
                }`}
              />
              <div className="text-[10px] text-gray-300">{light.room}</div>
            </motion.button>
          ))}
        </div>

        {/* Check Button */}
        <motion.button
          onClick={checkSolution}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full px-3 py-1.5 bg-purple-500 hover:bg-purple-600 rounded-lg text-xs font-semibold transition-colors"
        >
          Verificar
        </motion.button>
      </div>
    </div>
  )
}

export default KNXGame
