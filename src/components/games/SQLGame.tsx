import { useState } from 'react'
import { motion } from 'framer-motion'

const SQLGame = () => {
  const [selectedColumns, setSelectedColumns] = useState<string[]>([])
  const [selectedTable, setSelectedTable] = useState<string>('')
  const [score, setScore] = useState(0)
  const [level, setLevel] = useState(1)

  const tables = ['users', 'products', 'orders', 'categories']
  const columns = {
    users: ['id', 'name', 'email', 'created_at'],
    products: ['id', 'title', 'price', 'stock'],
    orders: ['id', 'user_id', 'total', 'date'],
    categories: ['id', 'name', 'description'],
  }

  const queries = [
    { table: 'users', columns: ['id', 'name', 'email'], correct: true },
    { table: 'products', columns: ['id', 'title', 'price'], correct: true },
    { table: 'orders', columns: ['id', 'user_id', 'total'], correct: true },
  ]

  const [currentQuery] = queries.slice(level - 1, level)

  const handleTableSelect = (table: string) => {
    setSelectedTable(table)
    setSelectedColumns([])
  }

  const handleColumnToggle = (column: string) => {
    if (!selectedTable) return
    
    setSelectedColumns((prev) =>
      prev.includes(column)
        ? prev.filter((c) => c !== column)
        : [...prev, column]
    )
  }

  const checkQuery = () => {
    if (
      selectedTable === currentQuery.table &&
      selectedColumns.length === currentQuery.columns.length &&
      currentQuery.columns.every((col) => selectedColumns.includes(col))
    ) {
      setScore((prev) => prev + 20)
      setLevel((prev) => Math.min(prev + 1, queries.length))
      setSelectedTable('')
      setSelectedColumns([])
    } else {
      setScore((prev) => Math.max(0, prev - 5))
    }
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="text-center mb-4">
        <h4 className="text-lg font-bold mb-2">Query Builder</h4>
        <p className="text-xs text-gray-400 mb-2">Construye la consulta SQL correcta</p>
        <div className="text-sm text-gray-300 mb-2">
          Nivel: <span className="text-blue-400">{level}</span> | Puntos: <span className="text-yellow-400">{score}</span>
        </div>
      </div>

      <div className="w-full max-w-xs space-y-4">
        {/* Query Preview */}
        <div className="bg-slate-800 p-3 rounded-lg border border-blue-500/30">
          <div className="text-xs text-gray-400 mb-2">SELECT</div>
          <div className="text-xs text-white font-mono">
            {selectedColumns.length > 0 ? selectedColumns.join(', ') : '*'}
          </div>
          <div className="text-xs text-gray-400 mt-2">FROM</div>
          <div className="text-xs text-white font-mono">{selectedTable || '?'}</div>
        </div>

        {/* Table Selection */}
        <div>
          <div className="text-xs text-gray-400 mb-2">Selecciona tabla:</div>
          <div className="grid grid-cols-2 gap-2">
            {tables.map((table) => (
              <motion.button
                key={table}
                onClick={() => handleTableSelect(table)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-2 rounded text-xs font-semibold transition-colors ${
                  selectedTable === table
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                }`}
              >
                {table}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Column Selection */}
        {selectedTable && (
          <div>
            <div className="text-xs text-gray-400 mb-2">Selecciona columnas:</div>
            <div className="grid grid-cols-2 gap-2">
              {columns[selectedTable as keyof typeof columns].map((column) => (
                <motion.button
                  key={column}
                  onClick={() => handleColumnToggle(column)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-2 rounded text-xs font-semibold transition-colors ${
                    selectedColumns.includes(column)
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  {column}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Submit Button */}
        {selectedTable && selectedColumns.length > 0 && (
          <motion.button
            onClick={checkQuery}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-sm font-semibold transition-colors"
          >
            Ejecutar Query
          </motion.button>
        )}
      </div>
    </div>
  )
}

export default SQLGame
