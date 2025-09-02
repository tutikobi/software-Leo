import React from 'react'
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts'

const data = [
  { name: '5 Estrelas', value: 20, color: '#10b981' },
  { name: '4 Estrelas', value: 20, color: '#84cc16' },
  { name: '3 Estrelas', value: 30, color: '#eab308' },
  { name: '2 Estrelas', value: 25, color: '#f97316' },
  { name: '1 Estrela', value: 15, color: '#ef4444' }
]

function PieChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Legend 
            verticalAlign="bottom" 
            height={36}
            formatter={(value, entry) => (
              <span style={{ color: entry.color }}>
                {value} {entry.payload.value}%
              </span>
            )}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PieChart

