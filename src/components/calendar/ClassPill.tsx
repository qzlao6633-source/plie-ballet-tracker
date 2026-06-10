import { memo } from 'react'
import type { ClassRecord } from '../../db/schema'
import { useClassTypeStore } from '../../stores/useClassTypeStore'

interface ClassPillProps {
  cls: ClassRecord
}

const ClassPill = memo(function ClassPill({ cls }: ClassPillProps) {
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const ct = classTypes.find((t) => t.id === cls.classTypeId)
  if (!ct) return null

  return (
    <div
      className="text-[6.5px] px-1 py-[1px] rounded-sm font-medium truncate"
      style={{ backgroundColor: ct.color + '20', color: ct.color }}
    >
      {ct.abbreviation}·{cls.durationMinutes}
    </div>
  )
})

export default ClassPill
