import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  ClipboardList, 
  CheckSquare, 
  FileText, 
  GraduationCap, 
  Star, 
  MessageSquare, 
  Settings,
  ChevronRight 
} from 'lucide-react'

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', badge: null },
  { path: '/plano-acao', icon: ClipboardList, label: 'Plano de Ação', badge: '2' },
  { path: '/verificacoes', icon: CheckSquare, label: 'Verificações', badge: '1' },
  { path: '/documentos', icon: FileText, label: 'Documentos', badge: '4' },
  { path: '/treinamentos', icon: GraduationCap, label: 'Treinamentos', badge: '5' },
  { path: '/reputacao-online', icon: Star, label: 'Reputação Online', badge: '6' },
  { path: '/comunicacao', icon: MessageSquare, label: 'Comunicação', badge: '7' },
  { path: '/configuracoes', icon: Settings, label: 'Configurações', badge: '8' }
]

function Sidebar() {
  const location = useLocation()

  return (
    <div className="w-64 bg-gray-800 text-white h-screen fixed left-0 top-0 overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Portal Adm Imóveis Compliance</h1>
        <p className="text-sm text-gray-400">Gestão de Compliance</p>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          
          return (
            <div key={item.path} className="mb-2">
              {item.path === '/' ? (
                <Link
                  to={item.path}
                  className={`flex items-center p-2 mb-2 rounded-md transition-colors ${
                    isActive 
                      ? 'bg-gray-700 text-white' 
                      : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <span className="mr-3">
                    <Icon size={20} />
                  </span>
                  <span>{item.label}</span>
                </Link>
              ) : (
                <button className="flex items-center w-full p-2 text-gray-300 hover:bg-gray-700 rounded-md transition-colors">
                  <span className="mr-3">
                    <Icon size={20} />
                  </span>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full mr-2">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          )
        })}
      </nav>
    </div>
  )
}

export default Sidebar

