import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { STAGES, SOURCES } from '../../data/sampleData'
import { useCRM } from '../../context/CRMContext'

const empty = { name: '', company: '', email: '', phone: '', stage: 'nuevo', source: 'LinkedIn', value: '', notes: '' }

export default function ProspectModal({ prospect, onClose }) {
  const { addProspect, updateProspect } = useCRM()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (prospect) setForm({ ...prospect, value: prospect.value?.toString() ?? '' })
    else setForm(empty)
  }, [prospect])

  const set = (field, val) => setForm(f => ({ ...f, [field]: val }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name    = 'Requerido'
    if (!form.company.trim()) e.company = 'Requerido'
    if (!form.email.trim())   e.email   = 'Requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const data = { ...form, value: parseFloat(form.value) || 0 }
    prospect ? updateProspect(data) : addProspect(data)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-base font-semibold">{prospect ? 'Editar Prospecto' : 'Nuevo Prospecto'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="Nombre *" error={errors.name}>
              <input value={form.name} onChange={e => set('name', e.target.value)} className={inp(errors.name)} placeholder="Nombre completo" />
            </Field>
            <Field label="Empresa *" error={errors.company}>
              <input value={form.company} onChange={e => set('company', e.target.value)} className={inp(errors.company)} placeholder="Empresa" />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Email *" error={errors.email}>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={inp(errors.email)} placeholder="email@empresa.com" />
            </Field>
            <Field label="Teléfono">
              <input value={form.phone} onChange={e => set('phone', e.target.value)} className={inp()} placeholder="+52 55 0000 0000" />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Etapa">
              <select value={form.stage} onChange={e => set('stage', e.target.value)} className={inp()}>
                {STAGES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </Field>
            <Field label="Fuente">
              <select value={form.source} onChange={e => set('source', e.target.value)} className={inp()}>
                {SOURCES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Valor estimado (MXN)">
            <input type="number" min="0" value={form.value} onChange={e => set('value', e.target.value)} className={inp()} placeholder="0" />
          </Field>
          <Field label="Notas">
            <textarea value={form.notes} onChange={e => set('notes', e.target.value)} rows={3} className={`${inp()} resize-none`} placeholder="Observaciones, próximos pasos..." />
          </Field>
          <div className="flex justify-end gap-3 pt-2 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-gray-600 border rounded-lg hover:bg-gray-50">Cancelar</button>
            <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
              {prospect ? 'Guardar cambios' : 'Agregar prospecto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
      {children}
      {error && <p className="text-xs text-red-500 mt-0.5">{error}</p>}
    </div>
  )
}

function inp(error) {
  return `w-full text-sm border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400 ${
    error ? 'border-red-400' : 'border-gray-200 focus:border-blue-400'
  }`
}
