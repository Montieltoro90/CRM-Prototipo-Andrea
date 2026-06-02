import { useState, useMemo } from 'react'
import { Plus, Search, Filter } from 'lucide-react'
import { useCRM } from '../context/CRMContext'
import { STAGES } from '../data/sampleData'
import ProspectTable from '../components/prospects/ProspectTable'
import ProspectModal from '../components/prospects/ProspectModal'

const fmt = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

export default function ProspectsPage() {
  const { prospects } = useCRM()
  const [modal, setModal]     = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch]   = useState('')
  const [stageFilter, setStageFilter] = useState('all')

  const filtered = useMemo(() => prospects.filter(p => {
    const matchStage  = stageFilter === 'all' || p.stage === stageFilter
    const matchSearch = !search || [p.name, p.company, p.email].some(f => f.toLowerCase().includes(search.toLowerCase()))
    return matchStage && matchSearch
  }), [prospects, search, stageFilter])

  const totalValue = filtered.reduce((s, p) => s + (p.value || 0), 0)
  const openEdit  = (p) => { setEditing(p); setModal(true) }
  const closeModal = ()  => { setModal(false); setEditing(null) }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total prospectos', value: prospects.length, color: 'text-gray-800' },
          { label: 'Activos',          value: prospects.filter(p => !['ganado','perdido'].includes(p.stage)).length, color: 'text-blue-600' },
          { label: 'Ganados',          value: prospects.filter(p => p.stage === 'ganado').length, color: 'text-green-600' },
          { label: 'Valor en pipeline', value: fmt.format(prospects.filter(p => !['ganado','perdido'].includes(p.stage)).reduce((s,p)=>s+p.value,0)), color: 'text-purple-600' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 px-4 py-3">
            <p className={`text-xl font-bold ${color}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex gap-2 flex-1 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por nombre, empresa..."
              className="pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-300 w-64" />
          </div>
          <div className="relative">
            <Filter size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select value={stageFilter} onChange={e => setStageFilter(e.target.value)}
              className="pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-300 bg-white appearance-none">
              <option value="all">Todas las etapas</option>
              {STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </div>
        </div>
        <button onClick={() => setModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          <Plus size={15} /> Nuevo prospecto
        </button>
      </div>

      {filtered.length > 0 && (
        <p className="text-xs text-gray-400">
          {filtered.length} prospecto{filtered.length !== 1 ? 's' : ''} — Valor total:
          <span className="font-medium text-gray-600"> {fmt.format(totalValue)}</span>
        </p>
      )}

      <ProspectTable prospects={filtered} onEdit={openEdit} />
      {modal && <ProspectModal prospect={editing} onClose={closeModal} />}
    </div>
  )
}
