import { useState } from 'react'
import { useClassTypeStore } from '../../stores/useClassTypeStore'
import { useLocationStore } from '../../stores/useLocationStore'
import { useSettingsStore } from '../../stores/useSettingsStore'
import { useClassStore } from '../../stores/useClassStore'
import { useUIStore } from '../../stores/useUIStore'
import type { ClassRecord } from '../../db/schema'

interface AddClassSheetProps {
  date?: string
}

export default function AddClassSheet({ date: initialDate }: AddClassSheetProps) {
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const locations = useLocationStore((s) => s.locations)
  const settings = useSettingsStore((s) => s.settings)
  const addClass = useClassStore((s) => s.addClass)
  const closeSheet = useUIStore((s) => s.closeSheet)

  const today = new Date().toISOString().substring(0, 10)
  const [date] = useState(initialDate || today)
  const [startTime, setStartTime] = useState('09:00')
  const [duration, setDuration] = useState(60)
  const [classTypeId, setClassTypeId] = useState(classTypes[0]?.id || '')
  const [locationId, setLocationId] = useState(locations[0]?.id || '')
  const [reminder, setReminder] = useState(settings.reminderDefault)

  if (!classTypes.length) return null

  const selectedType = classTypes.find((t) => t.id === classTypeId)
  const price = selectedType?.pricePerClass || 0

  const durations = [45, 60, 90, 120]
  const reminders = [null, 5, 10, 15, 30, 60]

  const handleSubmit = async () => {
    const record: ClassRecord = {
      id: crypto.randomUUID(),
      date,
      startTime,
      durationMinutes: duration,
      classTypeId,
      locationId: locationId || 'default',
      reminderMinutes: reminder,
      price,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    await addClass(record)
    closeSheet()
  }

  return (
    <div className="p-4 space-y-3 pb-8">
      <div className="text-center mb-2">
        <h2 className="font-serif text-lg">添加课时</h2>
        <p className="text-[10px] text-warm-400 mt-0.5">
          {new Date(date).getFullYear()}年{new Date(date).getMonth() + 1}月{new Date(date).getDate()}日
        </p>
      </div>

      {/* Class Type */}
      <div className="bg-white rounded-xl p-3 border border-warm-200">
        <label className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-2 block">课时类型</label>
        <div className="flex gap-2 flex-wrap">
          {classTypes.map((ct) => (
            <button
              key={ct.id}
              onClick={() => setClassTypeId(ct.id)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all active:scale-95 ${
                classTypeId === ct.id
                  ? 'bg-warm-900 text-rose-100 border-warm-900'
                  : 'bg-warm-50 text-warm-600 border-warm-200'
              }`}
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {ct.name}
            </button>
          ))}
        </div>
      </div>

      {/* Start Time */}
      <div className="bg-white rounded-xl p-3 border border-warm-200">
        <label className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-1 block">开始时间</label>
        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
          className="text-sm font-medium text-warm-800 bg-transparent outline-none"
        />
      </div>

      {/* Duration */}
      <div className="bg-white rounded-xl p-3 border border-warm-200">
        <label className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-2 block">时长（分钟）</label>
        <div className="flex gap-2">
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className={`flex-1 text-xs py-1.5 rounded-lg border transition-all active:scale-95 ${
                duration === d
                  ? 'bg-warm-900 text-rose-100 border-warm-900'
                  : 'bg-warm-50 text-warm-600 border-warm-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="bg-white rounded-xl p-3 border border-warm-200">
        <label className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-1 block">地点</label>
        <select
          value={locationId}
          onChange={(e) => setLocationId(e.target.value)}
          className="text-sm font-medium text-warm-800 bg-transparent outline-none w-full"
        >
          {locations.map((l) => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>
      </div>

      {/* Reminder */}
      <div className="bg-white rounded-xl p-3 border border-warm-200">
        <label className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-2 block">提前提醒</label>
        <div className="flex gap-1.5 flex-wrap">
          {reminders.map((r) => (
            <button
              key={r === null ? 'none' : r}
              onClick={() => setReminder(r)}
              className={`text-[10px] px-2.5 py-1 rounded-full border transition-all active:scale-95 ${
                reminder === r
                  ? 'bg-warm-900 text-rose-100 border-warm-900'
                  : 'bg-warm-50 text-warm-500 border-warm-200'
              }`}
            >
              {r === null ? '不提醒' : `${r}分钟`}
            </button>
          ))}
        </div>
      </div>

      {/* Price preview */}
      <div className="flex items-center justify-between px-1">
        <span className="text-xs text-warm-400">课酬</span>
        <span className="font-serif text-lg font-medium">¥{price}</span>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={closeSheet}
          className="flex-1 py-3 rounded-xl border border-warm-300 text-warm-600 text-sm font-medium active:scale-[0.98] transition-transform"
        >
          取消
        </button>
        <button
          onClick={handleSubmit}
          className="flex-[2] py-3 rounded-xl bg-warm-900 text-rose-100 text-sm font-medium active:scale-[0.98] transition-transform"
        >
          确认添加
        </button>
      </div>
    </div>
  )
}
