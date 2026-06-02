import { STAGES } from '../../data/sampleData'

const colorMap = {
  blue:   'bg-blue-100 text-blue-700',
  purple: 'bg-purple-100 text-purple-700',
  yellow: 'bg-yellow-100 text-yellow-700',
  orange: 'bg-orange-100 text-orange-700',
  green:  'bg-green-100 text-green-700',
  red:    'bg-red-100 text-red-600',
}

export default function StageBadge({ stage }) {
  const s = STAGES.find(s => s.id === stage)
  if (!s) return null
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colorMap[s.color]}`}>
      {s.label}
    </span>
  )
}
