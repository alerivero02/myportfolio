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
      prev.includes(column) ? prev.filter((c) => c !== column) : [...prev, column]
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
    <div className="w-full h-full flex flex-col items-center overflow-hidden overflow-y-auto">
      <div className="text-center mb-1 flex-shrink-0">
        <div className="text-[10px] text-gray-300">
          Nv.<span className="text-blue-400">{level}</span> | <span className="text-yellow-400">{score}</span>pts
        </div>
      </div>

      <div className="w-full space-y-1.5 flex-1 min-h-0">
        {/* Query Preview */}
        <div className="bg-slate-800 p-1.5 rounded border border-blue-500/30">
          <div className="text-[9px] text-gray-400 font-mono">
            SELECT {selectedColumns.length > 0 ? selectedColumns.join(', ') : '*'} FROM {selectedTable || '?'}
          </div>
        </div>

        {/* Table Selection */}
        <div>
          <div className="text-[9px] text-gray-400 mb-0.5">Tabla:</div>
          <div className="grid grid-cols-2 gap-1">
            {tables.map((table) => (
              <motion.button
                key={table}
                onClick={() => handleTableSelect(table)}
                whileTap={{ scale: 0.95 }}
                className={`p-1 rounded text-[9px] font-semibold transition-colors ${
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
            <div className="text-[9px] text-gray-400 mb-0.5">Columnas:</div>
            <div className="grid grid-cols-2 gap-1">
              {columns[selectedTable as keyof typeof columns].map((column) => (
                <motion.button
                  key={column}
                  onClick={() => handleColumnToggle(column)}
                  whileTap={{ scale: 0.95 }}
                  className={`p-1 rounded text-[9px] font-semibold transition-colors ${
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

        {/* Submit */}
        {selectedTable && selectedColumns.length > 0 && (
          <motion.button
            onClick={checkQuery}
            whileTap={{ scale: 0.95 }}
            className="w-full px-2 py-1 bg-blue-500 hover:bg-blue-600 rounded text-[10px] font-semibold transition-colors"
          >
            Ejecutar
          </motion.button>
        )}
      </div>
    </div>
  )
}

export default SQLGame
