import React from 'react'
import { CheckCircle, AlertCircle, FileCheck, Calendar, Users } from 'lucide-react'

const activities = [
  {
    id: 1,
    title: 'Verificação de SLAs de Atendimento concluída',
    time: 'Hoje, 09:45',
    user: 'Roberto Silva',
    type: 'success',
    icon: CheckCircle
  },
  {
    id: 2,
    title: 'Nova não conformidade: Tempo de resposta por e-mail',
    time: 'Ontem, 15:30',
    user: 'Ana Oliveira',
    type: 'error',
    icon: AlertCircle
  },
  {
    id: 3,
    title: 'POP de Resposta a Reclamações aprovado',
    time: 'Ontem, 11:20',
    user: 'Carlos Mendes',
    type: 'success',
    icon: FileCheck
  },
  {
    id: 4,
    title: 'Lembrete: Auditoria interna agendada',
    time: 'Amanhã, 10:00',
    user: 'Equipe de Compliance',
    type: 'warning',
    icon: Calendar
  },
  {
    id: 5,
    title: 'Treinamento de Comunicação Assertiva concluído',
    time: '22/05/2025',
    user: 'Departamento de Atendimento',
    type: 'success',
    icon: Users
  }
]

function ActivityList() {
  return (
    <div className="space-y-4">
      {activities.map((activity) => {
        const Icon = activity.icon
        return (
          <div key={activity.id} className="flex items-start space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className={`p-2 rounded-full ${
              activity.type === 'success' ? 'bg-green-100' :
              activity.type === 'error' ? 'bg-red-100' :
              activity.type === 'warning' ? 'bg-yellow-100' :
              'bg-blue-100'
            }`}>
              <Icon className={`w-4 h-4 ${
                activity.type === 'success' ? 'text-green-600' :
                activity.type === 'error' ? 'text-red-600' :
                activity.type === 'warning' ? 'text-yellow-600' :
                'text-blue-600'
              }`} />
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 mb-1">
                {activity.title}
              </p>
              <p className="text-xs text-gray-500">
                {activity.time} - {activity.user}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ActivityList

