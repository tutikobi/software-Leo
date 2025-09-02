import React from 'react'
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', value: 12 },
  { month: 'Fev', value: 19 },
  { month: 'Mar', value: 15 },
  { month: 'Abr', value: 8 },
  { month: 'Mai', value: 7 }
]

function BarChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RechartsBarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Bar dataKey="value" fill="#ef4444" />
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default BarChart

