import { Building2, Mail, DollarSign } from 'lucide-react'

const fmt = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

export default function KanbanCard({ prospect, onDragStart, onClick }) {
  return (
    <div
      draggable
      onDragStart={e => { e.dataTransfer.effectAllowed = 'move'; onDragStart(prospect.id) }}
      onClick={() => onClick(prospect)}
      className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm cursor-grab active:cursor-grabbing hover:border-blue-300 hover:shadow-md transition-all select-none"
    >
      <p className="font-medium text-sm text-gray-900 truncate">{prospect.name}</p>
      <div className="mt-1.5 space-y-1">
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Building2 size={11} /><span className="truncate">{prospect.company}</span>
        </div>
        {prospect.email && (
          <div className="flex items-center gap-1.5 text-xs text-gray-400">
            <Mail size={11} /><span className="truncate">{prospect.email}</span>
          </div>
        )}
      </div>
      {prospect.value > 0 && (
        <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-purple-600">
          <DollarSign size={11} />{fmt.format(prospect.value)}
        </div>
      )}
      <div className="mt-2">
        <span className="text-xs text-gray-400">{prospect.source}</span>
      </div>
    </div>
  )
}
