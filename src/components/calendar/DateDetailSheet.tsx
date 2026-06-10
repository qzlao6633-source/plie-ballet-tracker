import { useClassStore } from '../../stores/useClassStore'
import { useClassTypeStore } from '../../stores/useClassTypeStore'
import { useLocationStore } from '../../stores/useLocationStore'
import { useUIStore } from '../../stores/useUIStore'
import dayjs from 'dayjs'

interface DateDetailSheetProps {
  date: string
}

export default function DateDetailSheet({ date }: DateDetailSheetProps) {
  const getClassesForDate = useClassStore((s) => s.getClassesForDate)
  const deleteClass = useClassStore((s) => s.deleteClass)
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const locations = useLocationStore((s) => s.locations)
  const closeSheet = useUIStore((s) => s.closeSheet)
  const openSheet = useUIStore((s) => s.openSheet)

  const classes = getClassesForDate(date)

  const getTypeName = (id: string) => classTypes.find((t) => t.id === id)?.name || '未知'
  const getTypeColor = (id: string) => classTypes.find((t) => t.id === id)?.color || '#999'
  const getLocationName = (id: string) => locations.find((l) => l.id === id)?.shortName || id

  const totalIncome = classes.reduce((s, c) => s + c.price, 0)

  return (
    <div className="p-4 pb-8 space-y-3">
      <div className="text-center mb-2">
        <h2 className="font-serif text-lg">
          {dayjs(date).format('M月D日 · ddd')}
        </h2>
        <p className="text-[10px] text-warm-400 mt-0.5">
          {classes.length} 节课 · 收入 ¥{totalIncome}
        </p>
      </div>

      {classes.map((cls) => (
        <div key={cls.id} className="bg-white rounded-xl p-3 border border-warm-200 flex items-center gap-3">
          <div
            className="w-2 h-8 rounded-full flex-shrink-0"
            style={{ backgroundColor: getTypeColor(cls.classTypeId) }}
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-warm-800">{getTypeName(cls.classTypeId)}</div>
            <div className="text-[10px] text-warm-400 mt-0.5">
              {cls.startTime} · {cls.durationMinutes}分钟 · {getLocationName(cls.locationId)}
            </div>
          </div>
          <div className="text-sm font-medium text-warm-700">¥{cls.price}</div>
          <button
            onClick={async () => {
              await deleteClass(cls.id)
            }}
            className="w-6 h-6 rounded-full bg-error-light text-error text-[10px] flex items-center justify-center flex-shrink-0"
          >
            ✕
          </button>
        </div>
      ))}

      <button
        onClick={() => {
          closeSheet()
          openSheet('addClass', { date })
        }}
        className="w-full py-3 rounded-xl border border-dashed border-warm-300 text-warm-500 text-sm font-medium"
      >
        + 添加课时
      </button>
    </div>
  )
}
