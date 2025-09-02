import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from 'recharts'

const data = [
  {
    name: 'Fase 1',
    Concluído: 80,
    Planejado: 100
  },
  {
    name: 'Fase 2',
    Concluído: 45,
    Planejado: 60
  },
  {
    name: 'Fase 3',
    Concluído: 10,
    Planejado: 30
  }
]

function ProgressChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
          <Bar dataKey="Concluído" fill="#3b82f6" />
          <Bar dataKey="Planejado" fill="#93c5fd" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProgressChart

