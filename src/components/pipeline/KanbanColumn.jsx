import KanbanCard from './KanbanCard'

const colorMap = {
  blue:   { header: 'bg-blue-600',   drop: 'bg-blue-50 border-blue-300'   },
  purple: { header: 'bg-purple-600', drop: 'bg-purple-50 border-purple-300' },
  yellow: { header: 'bg-yellow-500', drop: 'bg-yellow-50 border-yellow-300' },
  orange: { header: 'bg-orange-500', drop: 'bg-orange-50 border-orange-300' },
  green:  { header: 'bg-green-600',  drop: 'bg-green-50 border-green-300'  },
  red:    { header: 'bg-red-500',    drop: 'bg-red-50 border-red-300'      },
}

const fmt = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

export default function KanbanColumn({ stage, prospects, dragOver, onDragStart, onDragOver, onDrop, onCardClick }) {
  const c = colorMap[stage.color]
  const total = prospects.reduce((s, p) => s + (p.value || 0), 0)

  return (
    <div className="flex flex-col min-w-[220px] max-w-[240px]">
      <div className={`${c.header} text-white rounded-t-xl px-3 py-2.5`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide">{stage.label}</span>
          <span className="bg-white/20 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">{prospects.length}</span>
        </div>
        {total > 0 && <p className="text-xs text-white/70 mt-0.5">{fmt.format(total)}</p>}
      </div>
      <div
        onDragOver={e => { e.preventDefault(); onDragOver(stage.id) }}
        onDrop={() => onDrop(stage.id)}
        className={`flex-1 min-h-[200px] rounded-b-xl border-2 border-t-0 p-2 space-y-2 transition-colors ${
          dragOver === stage.id ? `${c.drop} border-2` : 'border-gray-200 bg-gray-50/50'
        }`}
      >
        {prospects.map(p => (
          <KanbanCard key={p.id} prospect={p} onDragStart={onDragStart} onClick={onCardClick} />
        ))}
        {prospects.length === 0 && <p className="text-xs text-gray-400 text-center pt-6">Sin prospectos</p>}
      </div>
    </div>
  )
}
