import { useState } from 'react'
import { useLocationStore } from '../../stores/useLocationStore'
// Location type used implicitly via useLocationStore

export default function LocationEditor() {
  const locations = useLocationStore((s) => s.locations)
  const add = useLocationStore((s) => s.add)
  const remove = useLocationStore((s) => s.remove)

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [shortName, setShortName] = useState('')

  const handleAdd = async () => {
    if (!name || !shortName) return
    await add({ id: crypto.randomUUID(), name, shortName })
    setName(''); setShortName(''); setShowForm(false)
  }

  return (
    <div className="p-4 pb-8 space-y-3">
      <h2 className="font-serif text-lg text-center">上课地点管理</h2>

      {locations.map((l) => (
        <div key={l.id} className="bg-white rounded-xl p-3 border border-warm-200 flex items-center gap-3">
          <span className="text-lg">📍</span>
          <div className="flex-1">
            <div className="text-sm font-medium text-warm-800">{l.name}</div>
            <div className="text-[10px] text-warm-400">{l.shortName}</div>
          </div>
          {!l.id.startsWith('default-') && (
            <button onClick={() => remove(l.id)} className="text-[10px] text-error px-2">删除</button>
          )}
        </div>
      ))}

      {showForm ? (
        <div className="bg-white rounded-xl p-3 border border-warm-200 space-y-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="地点全名（如：朝阳路校区 A1）" className="w-full text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          <input value={shortName} onChange={(e) => setShortName(e.target.value)} placeholder="简称（如：朝阳校）" className="w-full text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          <div className="flex gap-2">
            <button onClick={() => setShowForm(false)} className="flex-1 py-2 text-sm border border-warm-200 rounded-lg">取消</button>
            <button onClick={handleAdd} className="flex-1 py-2 text-sm bg-warm-900 text-rose-100 rounded-lg">添加</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full py-3 rounded-xl border border-dashed border-warm-300 text-warm-500 text-sm"
        >
          + 添加新地点
        </button>
      )}
    </div>
  )
}
