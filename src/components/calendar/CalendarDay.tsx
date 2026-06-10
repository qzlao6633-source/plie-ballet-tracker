import { memo } from 'react'
import type { ClassRecord } from '../../db/schema'
import ClassPill from './ClassPill'
import dayjs from 'dayjs'

interface CalendarDayProps {
  date: string | null
  isToday: boolean
  classes: ClassRecord[]
  onTap: (date: string) => void
}

const CalendarDay = memo(function CalendarDay({ date, isToday, classes, onTap }: CalendarDayProps) {
  if (!date) {
    return <div className="bg-warm-50" />
  }

  const dayNum = dayjs(date).date()

  return (
    <button
      onClick={() => onTap(date)}
      className="bg-white flex flex-col p-[2px] min-h-[44px] active:bg-warm-50 transition-colors"
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <div className="flex justify-end mb-0.5">
        <span
          className={`text-[8px] font-medium w-[15px] h-[15px] flex items-center justify-center rounded-full ${
            isToday ? 'bg-warm-900 text-rose-200' : 'text-warm-600'
          }`}
        >
          {dayNum}
        </span>
      </div>
      <div className="flex flex-col gap-[1px]">
        {classes.slice(0, 3).map((cls) => (
          <ClassPill key={cls.id} cls={cls} />
        ))}
        {classes.length > 3 && (
          <span className="text-[6.5px] text-warm-400 pl-0.5">+{classes.length - 3}</span>
        )}
      </div>
    </button>
  )
})

export default CalendarDay
