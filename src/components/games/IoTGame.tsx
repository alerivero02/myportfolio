import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const IoTGame = () => {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Sensor', connected: false, xPct: 20, yPct: 25 },
    { id: 2, name: 'Light', connected: false, xPct: 75, yPct: 35 },
    { id: 3, name: 'Cam', connected: false, xPct: 45, yPct: 75 },
  ])
  const hubPct = { xPct: 70, yPct: 70 }
  const [connectedCount, setConnectedCount] = useState(0)
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState(30)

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
    setConnectedCount(0)
    setDevices((prev) => prev.map((d) => ({ ...d, connected: false })))
  }

  const connectDevice = (deviceId: number) => {
    if (!isPlaying) return
    setDevices((prevDevices) => {
      const device = prevDevices.find((d) => d.id === deviceId)
      if (!device || device.connected) return prevDevices
      const dist = Math.sqrt(
        Math.pow(device.xPct - hubPct.xPct, 2) + Math.pow(device.yPct - hubPct.yPct, 2)
      )
      if (dist > 55) return prevDevices
      setConnectedCount((c) => c + 1)
      setScore((prev) => prev + 15)
      return prevDevices.map((d) => (d.id === deviceId ? { ...d, connected: true } : d))
    })
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center overflow-hidden">
      <div className="text-center mb-1 flex-shrink-0">
        {!isPlaying ? (
          <>
            <p className="text-[9px] text-gray-400 mb-1">Conecta dispositivos al hub</p>
            <button
              onClick={startGame}
              className="px-3 py-1 bg-teal-500 hover:bg-teal-600 rounded text-[10px] font-semibold transition-colors"
            >
              Iniciar
            </button>
          </>
        ) : (
          <div className="text-[10px] text-gray-300">
            <span className="text-green-400">{connectedCount}/{devices.length}</span> | {score}pts | <span className="text-red-400">{timeLeft}s</span>
          </div>
        )}
      </div>

      {isPlaying && (
        <div className="relative w-full flex-1 min-h-0 bg-slate-800/50 rounded border border-teal-500/30 overflow-hidden">
          {/* Hub */}
          <motion.div
            className="absolute w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-[8px] shadow-md shadow-teal-500/50"
            style={{ left: `${hubPct.xPct}%`, top: `${hubPct.yPct}%`, transform: 'translate(-50%, -50%)' }}
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            HUB
          </motion.div>

          {/* Devices */}
          {devices.map((device) => (
            <motion.button
              key={device.id}
              onClick={() => connectDevice(device.id)}
              className={`absolute w-8 h-8 rounded flex items-center justify-center text-[8px] font-semibold transition-all ${
                device.connected
                  ? 'bg-green-500 text-white'
                  : 'bg-yellow-500 text-white cursor-pointer'
              }`}
              style={{ left: `${device.xPct}%`, top: `${device.yPct}%`, transform: 'translate(-50%, -50%)' }}
              whileTap={{ scale: 0.9 }}
              disabled={device.connected}
            >
              {device.name}
            </motion.button>
          ))}

          {/* Connection Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {devices
              .filter((d) => d.connected)
              .map((device) => (
                <line
                  key={`line-${device.id}`}
                  x1={`${device.xPct}%`}
                  y1={`${device.yPct}%`}
                  x2={`${hubPct.xPct}%`}
                  y2={`${hubPct.yPct}%`}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="4,4"
                />
              ))}
          </svg>
        </div>
      )}
    </div>
  )
}

export default IoTGame
