import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const IoTGame = () => {
  const [devices, setDevices] = useState([
    { id: 1, name: 'Sensor Temp', connected: false, x: 50, y: 50 },
    { id: 2, name: 'Smart Light', connected: false, x: 150, y: 80 },
    { id: 3, name: 'Camera', connected: false, x: 100, y: 150 },
  ])
  const [hub, setHub] = useState({ x: 200, y: 200, connected: 0 })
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
    setDevices((prev) => prev.map((d) => ({ ...d, connected: false })))
    setHub((prev) => ({ ...prev, connected: 0 }))
  }

  const connectDevice = (deviceId: number) => {
    if (!isPlaying) return
    
    setDevices((prevDevices) => {
      const device = prevDevices.find((d) => d.id === deviceId)
      if (!device || device.connected) return prevDevices
      
      const updated = prevDevices.map((d) => (d.id === deviceId ? { ...d, connected: true } : d))
      setHub((prevHub) => ({ ...prevHub, connected: prevHub.connected + 1 }))
      setScore((prevScore) => prevScore + 15)
      return updated
    })
  }

  const isConnected = (device: typeof devices[0]) => {
    const distance = Math.sqrt(
      Math.pow(device.x - hub.x, 2) + Math.pow(device.y - hub.y, 2)
    )
    return distance < 80
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="text-center mb-4">
        <h4 className="text-lg font-bold mb-2">IoT Device Connection</h4>
        <p className="text-xs text-gray-400 mb-2">Conecta los dispositivos al hub</p>
        {!isPlaying ? (
          <button
            onClick={startGame}
            className="px-4 py-2 bg-teal-500 hover:bg-teal-600 rounded-lg text-sm font-semibold transition-colors"
          >
            Iniciar Conexión
          </button>
        ) : (
          <div className="text-sm text-gray-300">
            Conectados: <span className="text-green-400">{hub.connected}/{devices.length}</span> | 
            Puntos: <span className="text-yellow-400">{score}</span> | 
            Tiempo: <span className="text-red-400">{timeLeft}s</span>
          </div>
        )}
      </div>

      {isPlaying && (
        <div className="relative w-full h-64 bg-slate-800/50 rounded-lg border border-teal-500/30 overflow-hidden">
          {/* Hub */}
          <motion.div
            className="absolute w-16 h-16 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-teal-500/50"
            style={{ left: hub.x - 32, top: hub.y - 32 }}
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
              className={`absolute w-12 h-12 rounded-lg flex items-center justify-center text-xs font-semibold transition-all ${
                device.connected
                  ? 'bg-green-500 text-white'
                  : isConnected(device)
                  ? 'bg-yellow-500 text-white cursor-pointer'
                  : 'bg-slate-600 text-gray-300'
              }`}
              style={{ left: device.x - 24, top: device.y - 24 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={device.connected || !isConnected(device)}
            >
              {device.name.split(' ')[0]}
            </motion.button>
          ))}

          {/* Connection Lines */}
          {devices
            .filter((d) => d.connected)
            .map((device) => (
              <svg
                key={`line-${device.id}`}
                className="absolute inset-0 pointer-events-none"
              >
                <line
                  x1={device.x}
                  y1={device.y}
                  x2={hub.x}
                  y2={hub.y}
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </svg>
            ))}
        </div>
      )}
    </div>
  )
}

export default IoTGame
