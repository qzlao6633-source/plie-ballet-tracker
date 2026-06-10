import { useMemo, useState } from 'react'
import { useClassStore } from '../../stores/useClassStore'
import { useClassTypeStore } from '../../stores/useClassTypeStore'
import { useLocationStore } from '../../stores/useLocationStore'
import { useCalendarStore } from '../../stores/useCalendarStore'
import dayjs from 'dayjs'

interface LogPageProps {
  onClose: () => void
}

export default function LogPage({ onClose }: LogPageProps) {
  const currentMonth = useCalendarStore((s) => s.currentMonth)
  const classesByMonth = useClassStore((s) => s.classesByMonth)
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const locations = useLocationStore((s) => s.locations)
  const [search, setSearch] = useState('')

  const monthClasses = classesByMonth[currentMonth] || []

  const filtered = useMemo(() => {
    if (!search) return monthClasses
    const q = search.toLowerCase()
    return monthClasses.filter((c) => {
      const ct = classTypes.find((t) => t.id === c.classTypeId)
      const l = locations.find((l) => l.id === c.locationId)
      return (
        ct?.name.toLowerCase().includes(q) ||
        l?.name.toLowerCase().includes(q) ||
        c.date.includes(q)
      )
    })
  }, [monthClasses, search, classTypes, locations])

  // Group by date
  const grouped = useMemo(() => {
    const map = new Map<string, typeof monthClasses>()
    ;[...filtered].sort((a, b) => b.date.localeCompare(a.date) || b.startTime.localeCompare(a.startTime)).forEach((c) => {
      const arr = map.get(c.date) || []
      arr.push(c)
      map.set(c.date, arr)
    })
    return Array.from(map.entries())
  }, [filtered])

  const getTypeName = (id: string) => classTypes.find((t) => t.id === id)?.name || '未知'
  const getTypeColor = (id: string) => classTypes.find((t) => t.id === id)?.color || '#999'
  const getLocationName = (id: string) => locations.find((l) => l.id === id)?.shortName || id

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="flex-shrink-0 bg-warm-900 px-4 pt-7 pb-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onClose} className="text-xs text-warm-400">← 返回</button>
          <h2 className="font-serif text-lg text-rose-200">课时记录</h2>
          <div className="w-12" />
        </div>
        <p className="text-[10px] text-warm-400 text-center">
          {dayjs(currentMonth).format('YYYY年M月')} · 共 {monthClasses.length} 条记录
        </p>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="搜索课时类型、地点..."
          className="w-full mt-2 bg-white/8 border border-white/10 rounded-lg text-[10px] text-white/60 px-3 py-2 outline-none focus:border-rose-500/30"
        />
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2">
        {grouped.map(([date, classes]) => (
          <div key={date}>
            <div className="text-[10px] font-medium text-warm-400 mb-1.5 px-1">
              {dayjs(date).format('M月D日 · ddd')}
            </div>
            {classes.map((cls) => (
              <div key={cls.id} className="bg-white rounded-lg p-2.5 border border-warm-200 flex items-center gap-3 mb-1.5">
                <div
                  className="w-1.5 h-8 rounded-full flex-shrink-0"
                  style={{ backgroundColor: getTypeColor(cls.classTypeId) }}
                />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-warm-800">{getTypeName(cls.classTypeId)}</div>
                  <div className="text-[9px] text-warm-400 mt-0.5">
                    {cls.startTime} · {cls.durationMinutes}分钟 · {getLocationName(cls.locationId)}
                  </div>
                </div>
                <div className="text-xs font-medium text-warm-700">¥{cls.price}</div>
              </div>
            ))}
          </div>
        ))}
        {grouped.length === 0 && (
          <div className="text-center py-12 text-warm-400 text-xs">
            {search ? '没有匹配的记录' : '本月暂无课时记录'}
          </div>
        )}
      </div>
    </div>
  )
}
