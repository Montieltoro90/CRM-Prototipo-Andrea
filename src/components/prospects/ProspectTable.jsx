import { useState } from 'react'
import { Pencil, Trash2, ChevronUp, ChevronDown } from 'lucide-react'
import StageBadge from './StageBadge'
import { useCRM } from '../../context/CRMContext'

const fmt = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })
const fmtDate = d => new Date(d).toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' })

const COLS = [
  { key: 'name',      label: 'Nombre'    },
  { key: 'company',   label: 'Empresa'   },
  { key: 'stage',     label: 'Etapa'     },
  { key: 'source',    label: 'Fuente'    },
  { key: 'value',     label: 'Valor'     },
  { key: 'updatedAt', label: 'Últ. act.' },
]

export default function ProspectTable({ prospects, onEdit }) {
  const { deleteProspect } = useCRM()
  const [sort, setSort] = useState({ key: 'updatedAt', dir: 'desc' })

  const toggleSort = (key) =>
    setSort(s => s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' })

  const sorted = [...prospects].sort((a, b) => {
    const av = a[sort.key] ?? ''
    const bv = b[sort.key] ?? ''
    const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv), 'es')
    return sort.dir === 'asc' ? cmp : -cmp
  })

  if (sorted.length === 0)
    return <div className="text-center py-16 text-gray-400"><p className="text-sm">No hay prospectos que coincidan con el filtro.</p></div>

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {COLS.map(({ key, label }) => (
              <th key={key} onClick={() => toggleSort(key)}
                className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wide cursor-pointer select-none hover:text-gray-700 whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  {label}
                  {sort.key === key
                    ? sort.dir === 'asc' ? <ChevronUp size={12} /> : <ChevronDown size={12} />
                    : <ChevronDown size={12} className="opacity-30" />}
                </span>
              </th>
            ))}
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wide">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sorted.map(p => (
            <tr key={p.id} className="hover:bg-blue-50/40 transition-colors group">
              <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{p.name}</td>
              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{p.company}</td>
              <td className="px-4 py-3"><StageBadge stage={p.stage} /></td>
              <td className="px-4 py-3 text-gray-500">{p.source}</td>
              <td className="px-4 py-3 text-gray-700 font-medium">{fmt.format(p.value)}</td>
              <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{fmtDate(p.updatedAt)}</td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => onEdit(p)} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"><Pencil size={14} /></button>
                  <button onClick={() => { if (confirm(`¿Eliminar a ${p.name}?`)) deleteProspect(p.id) }}
                    className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={14} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
