export const STAGES = [
  { id: 'nuevo',       label: 'Nuevo Lead',        color: 'blue'   },
  { id: 'contactado',  label: 'Contactado',         color: 'purple' },
  { id: 'propuesta',   label: 'Propuesta Enviada',  color: 'yellow' },
  { id: 'negociacion', label: 'Negociación',        color: 'orange' },
  { id: 'ganado',      label: 'Ganado',             color: 'green'  },
  { id: 'perdido',     label: 'Perdido',            color: 'red'    },
]

export const SOURCES = ['LinkedIn', 'Referido', 'Sitio Web', 'Evento', 'Cold Outreach', 'Otro']

export const INITIAL_PROSPECTS = [
  { id: '1', name: 'Carlos Mendoza',  company: 'Tech Solutions SA',    email: 'carlos@techsolutions.com',   phone: '+52 55 1234 5678', stage: 'contactado',  source: 'LinkedIn',      value: 45000,  notes: 'Interesado en módulo de facturación electrónica.',          createdAt: '2026-05-15T10:00:00Z', updatedAt: '2026-05-20T14:30:00Z' },
  { id: '2', name: 'Ana García',      company: 'Distribuidora Norte',  email: 'ana.garcia@distnorte.mx',    phone: '+52 81 9876 5432', stage: 'propuesta',   source: 'Referido',      value: 120000, notes: 'Demo realizada el 18/05. Esperando decisión del comité.', createdAt: '2026-05-10T09:00:00Z', updatedAt: '2026-05-22T11:00:00Z' },
  { id: '3', name: 'Roberto Sánchez', company: 'Constructora Sánchez', email: 'r.sanchez@construsanchez.com', phone: '+52 33 5555 0001', stage: 'nuevo',       source: 'Sitio Web',     value: 80000,  notes: 'Dejó sus datos en el formulario de contacto.',            createdAt: '2026-05-28T08:00:00Z', updatedAt: '2026-05-28T08:00:00Z' },
  { id: '4', name: 'Laura Torres',    company: 'Grupo Retail MX',      email: 'ltorres@gruporetail.mx',     phone: '+52 55 2222 3333', stage: 'negociacion', source: 'LinkedIn',      value: 200000, notes: 'Negociando términos del contrato anual.',                  createdAt: '2026-04-20T10:00:00Z', updatedAt: '2026-05-25T16:00:00Z' },
  { id: '5', name: 'Miguel Herrera',  company: 'Farmacia El Sol',      email: 'mherrera@farmaciasol.com',   phone: '+52 744 111 2222', stage: 'ganado',      source: 'Evento',        value: 35000,  notes: 'Contrato firmado el 20/05. Implementación en Junio.',      createdAt: '2026-04-01T10:00:00Z', updatedAt: '2026-05-20T10:00:00Z' },
  { id: '6', name: 'Patricia Ruiz',   company: 'Startup Fintech MX',   email: 'patricia@fintechmx.io',      phone: '+52 55 4444 5555', stage: 'perdido',     source: 'Cold Outreach', value: 60000,  notes: 'Optaron por competidor. Re-contactar en Q4.',              createdAt: '2026-03-15T10:00:00Z', updatedAt: '2026-05-10T09:00:00Z' },
]
