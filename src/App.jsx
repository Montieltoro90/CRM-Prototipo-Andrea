import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Layout/Sidebar'
import Header from './components/Layout/Header'
import ProspectsPage from './pages/ProspectsPage'
import PipelinePage from './pages/PipelinePage'

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <Routes>
            <Route path="/" element={<Navigate to="/prospectos" replace />} />
            <Route path="/prospectos" element={<ProspectsPage />} />
            <Route path="/pipeline" element={<PipelinePage />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
