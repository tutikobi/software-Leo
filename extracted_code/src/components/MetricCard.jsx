import React from 'react'
import { CheckCircle, AlertCircle, Star, GraduationCap, TrendingUp, TrendingDown } from 'lucide-react'

const iconMap = {
  check: CheckCircle,
  alert: AlertCircle,
  star: Star,
  graduation: GraduationCap
}

function MetricCard({ title, value, change, changeType, icon }) {
  const Icon = iconMap[icon]
  const isPositive = changeType === 'positive'
  const TrendIcon = isPositive ? TrendingUp : TrendingDown
  
  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm font-medium text-gray-600">{title}</div>
        <div className={`p-2 rounded-full ${
          icon === 'check' ? 'bg-green-100' :
          icon === 'alert' ? 'bg-red-100' :
          icon === 'star' ? 'bg-yellow-100' :
          'bg-blue-100'
        }`}>
          <Icon className={`w-5 h-5 ${
            icon === 'check' ? 'text-green-600' :
            icon === 'alert' ? 'text-red-600' :
            icon === 'star' ? 'text-yellow-600' :
            'text-blue-600'
          }`} />
        </div>
      </div>
      
      <div className="mb-2">
        <div className="text-2xl font-bold text-gray-900">{value}</div>
      </div>
      
      <div className="flex items-center text-sm">
        <TrendIcon className={`w-4 h-4 mr-1 ${
          isPositive ? 'text-green-500' : 'text-red-500'
        }`} />
        <span className={isPositive ? 'text-green-600' : 'text-red-600'}>
          {change}
        </span>
      </div>
    </div>
  )
}

export default MetricCard

