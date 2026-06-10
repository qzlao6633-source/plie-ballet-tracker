import { useEffect } from 'react'
import TopBar from '../components/ui/TopBar'
import CalendarGrid from '../components/calendar/CalendarGrid'
import BottomSheet from '../components/ui/BottomSheet'
import AddClassSheet from '../components/class-form/AddClassSheet'
import DateDetailSheet from '../components/calendar/DateDetailSheet'
import CopyWeekSheet from '../components/calendar/CopyWeekSheet'
import { useCalendarStore } from '../stores/useCalendarStore'
import { useClassStore } from '../stores/useClassStore'
import { useUIStore } from '../stores/useUIStore'

export default function CalendarPage() {
  const currentMonth = useCalendarStore((s) => s.currentMonth)
  const prevMonth = useCalendarStore((s) => s.prevMonth)
  const nextMonth = useCalendarStore((s) => s.nextMonth)
  const fetchMonth = useClassStore((s) => s.fetchMonth)
  const activeSheet = useUIStore((s) => s.activeSheet)
  const sheetParams = useUIStore((s) => s.sheetParams)
  const closeSheet = useUIStore((s) => s.closeSheet)
  const openSheet = useUIStore((s) => s.openSheet)

  useEffect(() => {
    fetchMonth(currentMonth)
  }, [currentMonth, fetchMonth])

  return (
    <div className="flex-1 flex flex-col">
      <TopBar
        showMonthNav
        currentMonth={currentMonth}
        onPrevMonth={prevMonth}
        onNextMonth={nextMonth}
      />

      <CalendarGrid />

      {/* Month summary bar */}
      <div
        className="bg-white border-t border-warm-200 px-4 py-1.5 flex items-center justify-between cursor-pointer"
        onClick={() => openSheet('copyWeek')}
      >
        <span className="text-[10px] text-warm-400">复制本周课表 →</span>
      </div>

      <BottomSheet open={activeSheet === 'addClass'} onClose={closeSheet}>
        <AddClassSheet date={sheetParams.date} />
      </BottomSheet>

      <BottomSheet open={activeSheet === 'dateDetail'} onClose={closeSheet}>
        {sheetParams.date && <DateDetailSheet date={sheetParams.date} />}
      </BottomSheet>

      <BottomSheet open={activeSheet === 'copyWeek'} onClose={closeSheet}>
        <CopyWeekSheet />
      </BottomSheet>
    </div>
  )
}
