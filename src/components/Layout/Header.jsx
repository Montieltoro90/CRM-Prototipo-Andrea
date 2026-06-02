import { useLocation } from 'react-router-dom'
import { useCRM } from '../../context/CRMContext'

const titles = {
  '/prospectos': { title: 'Prospectos',        subtitle: 'Gestiona tu lista de contactos y leads' },
  '/pipeline':   { title: 'Pipeline de Ventas', subtitle: 'Visualiza el avance de cada prospecto'  },
}

export default function Header() {
  const { pathname } = useLocation()
  const { prospects } = useCRM()
  const { title, subtitle } = titles[pathname] ?? { title: '', subtitle: '' }
  const ganados = prospects.filter(p => p.stage === 'ganado').length
  const total   = prospects.length

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
      <div>
        <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
        <p className="text-xs text-gray-500">{subtitle}</p>
      </div>
      <div className="flex items-center gap-4">
        <Stat label="Total"      value={total}   color="text-gray-700" />
        <Stat label="Ganados"    value={ganados} color="text-green-600" />
        <Stat label="Conversión" value={total ? `${Math.round((ganados/total)*100)}%` : '0%'} color="text-blue-600" />
      </div>
    </header>
  )
}

function Stat({ label, value, color }) {
  return (
    <div className="text-center bg-gray-50 rounded-lg px-3 py-1.5">
      <p className={`font-bold text-base ${color}`}>{value}</p>
      <p className="text-xs text-gray-400">{label}</p>
    </div>
  )
}
