import { useState } from 'react'
import { useCRM } from '../context/CRMContext'
import { STAGES } from '../data/sampleData'
import KanbanColumn from '../components/pipeline/KanbanColumn'
import ProspectModal from '../components/prospects/ProspectModal'

export default function PipelinePage() {
  const { prospects, moveStage } = useCRM()
  const [dragging, setDragging] = useState(null)
  const [dragOver, setDragOver] = useState(null)
  const [editing, setEditing]   = useState(null)

  const handleDrop = (targetStage) => {
    if (dragging && targetStage) moveStage(dragging, targetStage)
    setDragging(null)
    setDragOver(null)
  }

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-4 scrollbar-thin">
        <div className="flex gap-3 min-w-max">
          {STAGES.map(stage => (
            <KanbanColumn
              key={stage.id}
              stage={stage}
              prospects={prospects.filter(p => p.stage === stage.id)}
              dragOver={dragOver}
              onDragStart={setDragging}
              onDragOver={setDragOver}
              onDrop={handleDrop}
              onCardClick={setEditing}
            />
          ))}
        </div>
      </div>
      {editing && <ProspectModal prospect={editing} onClose={() => setEditing(null)} />}
    </div>
  )
}
