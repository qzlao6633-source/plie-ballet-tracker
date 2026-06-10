import { useMemo, useCallback } from 'react'
import { getMonthGrid } from '../../utils/date'
import { useClassStore } from '../../stores/useClassStore'
import { useCalendarStore } from '../../stores/useCalendarStore'
import { useUIStore } from '../../stores/useUIStore'
import CalendarDay from './CalendarDay'
import dayjs from 'dayjs'

export default function CalendarGrid() {
  const currentMonth = useCalendarStore((s) => s.currentMonth)
  const classesByMonth = useClassStore((s) => s.classesByMonth)
  const openSheet = useUIStore((s) => s.openSheet)

  const weeks = useMemo(() => getMonthGrid(currentMonth), [currentMonth])
  const today = dayjs().format('YYYY-MM-DD')

  const monthClasses = classesByMonth[currentMonth] || []

  const classesByDate = useMemo(() => {
    const map = new Map<string, typeof monthClasses>()
    monthClasses.forEach((c) => {
      const arr = map.get(c.date) || []
      arr.push(c)
      map.set(c.date, arr)
    })
    return map
  }, [monthClasses])

  const handleDayTap = useCallback((date: string) => {
    const dayClasses = classesByDate.get(date) || []
    if (dayClasses.length > 0) {
      openSheet('dateDetail', { date })
    } else {
      openSheet('addClass', { date })
    }
  }, [classesByDate, openSheet])

  const weekdays = ['一', '二', '三', '四', '五', '六', '日']

  return (
    <div className="flex-1 flex flex-col">
      {/* Weekday header */}
      <div className="grid grid-cols-7 gap-[1px] bg-warm-900 px-[1px]">
        {weekdays.map((d) => (
          <div key={d} className="text-center py-1.5 bg-warm-900">
            <span className="text-[8px] text-warm-400 font-medium">{d}</span>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="flex-1 grid grid-cols-7 gap-[1px] bg-warm-100 p-[1px] overflow-hidden">
        {weeks.flat().map((date, i) => (
          <CalendarDay
            key={date || `empty-${i}`}
            date={date}
            isToday={date === today}
            classes={date ? (classesByDate.get(date) || []) : []}
            onTap={handleDayTap}
          />
        ))}
      </div>
    </div>
  )
}
