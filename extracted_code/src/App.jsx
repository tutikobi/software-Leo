import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import PlanoAcao from './pages/PlanoAcao'
import Verificacoes from './pages/Verificacoes'
import Documentos from './pages/Documentos'
import Treinamentos from './pages/Treinamentos'
import ReputacaoOnline from './pages/ReputacaoOnline'
import Comunicacao from './pages/Comunicacao'
import Configuracoes from './pages/Configuracoes'

function App() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/plano-acao" element={<PlanoAcao />} />
          <Route path="/verificacoes" element={<Verificacoes />} />
          <Route path="/documentos" element={<Documentos />} />
          <Route path="/treinamentos" element={<Treinamentos />} />
          <Route path="/reputacao-online" element={<ReputacaoOnline />} />
          <Route path="/comunicacao" element={<Comunicacao />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

