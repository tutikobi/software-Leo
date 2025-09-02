import React from 'react'
import { Search, Bell, User } from 'lucide-react'
import MetricCard from '../components/MetricCard'
import ProgressChart from '../components/ProgressChart'
import PieChart from '../components/PieChart'
import BarChart from '../components/BarChart'
import ActivityList from '../components/ActivityList'

function Dashboard() {
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Pesquisar..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          {/* Notifications */}
          <div className="relative">
            <Bell className="text-gray-600 cursor-pointer" size={24} />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </div>
          
          {/* Period Filter */}
          <select className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option>Últimos 30 dias</option>
            <option>Últimos 90 dias</option>
            <option>Este ano</option>
            <option>Todo o período</option>
          </select>
          
          {/* Export Button */}
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Exportar
          </button>
          
          {/* User */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User className="text-white" size={16} />
            </div>
            <span className="text-sm text-gray-700">Administrador</span>
          </div>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Atividades Concluídas"
          value="42/78"
          change="+12% em relação ao mês anterior"
          changeType="positive"
          icon="check"
        />
        <MetricCard
          title="Não Conformidades"
          value="7"
          change="+5% em relação ao mês anterior"
          changeType="negative"
          icon="alert"
        />
        <MetricCard
          title="Avaliação Média (Google)"
          value="2.8/5.0"
          change="+0.7 em relação ao mês anterior"
          changeType="positive"
          icon="star"
        />
        <MetricCard
          title="Treinamentos Concluídos"
          value="85%"
          change="+15% em relação ao mês anterior"
          changeType="positive"
          icon="graduation"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Progresso do Plano de Ação</h3>
          <ProgressChart />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Distribuição de Avaliações</h3>
          <PieChart />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Não Conformidades por Mês</h3>
          <BarChart />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Atividades Recentes</h3>
          <ActivityList />
        </div>
      </div>
    </div>
  )
}

export default Dashboard

