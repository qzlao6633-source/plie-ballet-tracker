import { useState, useMemo } from 'react'
import { getWeeksOfMonth } from '../../utils/date'
import { useCalendarStore } from '../../stores/useCalendarStore'
import { useClassStore } from '../../stores/useClassStore'
import { useUIStore } from '../../stores/useUIStore'
import dayjs from 'dayjs'

export default function CopyWeekSheet() {
  const currentMonth = useCalendarStore((s) => s.currentMonth)
  const copyWeek = useClassStore((s) => s.copyWeek)
  const closeSheet = useUIStore((s) => s.closeSheet)
  const showToast = useUIStore((s) => s.showToast)

  const weeks = useMemo(() => getWeeksOfMonth(currentMonth), [currentMonth])
  const today = dayjs().format('YYYY-MM-DD')

  // Find current week as source
  const currentWeekIndex = weeks.findIndex((w) => w.dates.includes(today))
  const [sourceWeekIndex, setSourceWeekIndex] = useState(currentWeekIndex >= 0 ? currentWeekIndex : 0)
  const [selectedTargets, setSelectedTargets] = useState<Set<number>>(new Set())

  const toggleTarget = (i: number) => {
    setSelectedTargets((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  const handleCopy = async () => {
    if (selectedTargets.size === 0) return
    const sourceWeek = weeks[sourceWeekIndex]
    const targetDates = Array.from(selectedTargets).flatMap((i) => weeks[i].dates)
    await copyWeek(sourceWeek.dates, targetDates)
    showToast(`已复制到 ${selectedTargets.size} 周`, 'success')
    closeSheet()
  }

  return (
    <div className="p-4 pb-8 space-y-4">
      <div className="text-center mb-2">
        <h2 className="font-serif text-lg">复制本周课表</h2>
        <p className="text-[10px] text-warm-400 mt-0.5">选择来源周和目标周，一键复制</p>
      </div>

      {/* Source week selection */}
      <div>
        <label className="text-[10px] uppercase tracking-wide text-rose-500 font-medium mb-2 block">复制来源</label>
        <div className="space-y-1">
          {weeks.map((w, i) => (
            <button
              key={i}
              onClick={() => setSourceWeekIndex(i)}
              className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-all ${
                i === sourceWeekIndex
                  ? 'bg-rose-50 border-rose-300 text-rose-700 font-medium'
                  : 'bg-white border-warm-200 text-warm-600'
              }`}
            >
              {w.label}
            </button>
          ))}
        </div>
      </div>

      {/* Target weeks */}
      <div>
        <label className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-2 block">目标周（可多选）</label>
        <div className="space-y-1">
          {weeks.map((w, i) => (
            i !== sourceWeekIndex && (
              <button
                key={i}
                onClick={() => toggleTarget(i)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-xs transition-all ${
                  selectedTargets.has(i)
                    ? 'bg-rose-50 border-rose-300'
                    : 'bg-white border-warm-200'
                }`}
              >
                <span className={selectedTargets.has(i) ? 'text-rose-700 font-medium' : 'text-warm-600'}>
                  {w.label}
                </span>
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    selectedTargets.has(i)
                      ? 'bg-rose-500 border-rose-500'
                      : 'border-warm-300'
                  }`}
                >
                  {selectedTargets.has(i) && (
                    <svg viewBox="0 0 10 10" className="w-2 h-2 text-white" fill="none" stroke="white" strokeWidth="2">
                      <path d="M2 5l2 2 4-5" />
                    </svg>
                  )}
                </span>
              </button>
            )
          ))}
        </div>
      </div>

      <button
        onClick={handleCopy}
        disabled={selectedTargets.size === 0}
        className={`w-full py-3 rounded-xl text-sm font-medium transition-all active:scale-[0.98] ${
          selectedTargets.size > 0
            ? 'bg-warm-900 text-rose-100'
            : 'bg-warm-200 text-warm-400'
        }`}
      >
        复制到已选 {selectedTargets.size} 周
      </button>
    </div>
  )
}
