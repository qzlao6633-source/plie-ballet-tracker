import { useState } from 'react'
import { useClassTypeStore } from '../../stores/useClassTypeStore'
import type { ClassType } from '../../db/schema'

export default function ClassTypeEditor() {
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const addType = useClassTypeStore((s) => s.addType)
  const deleteType = useClassTypeStore((s) => s.deleteType)

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [abbreviation, setAbbreviation] = useState('')
  const [price, setPrice] = useState(200)
  const [color, setColor] = useState('#E11D48')
  const [participateInBonus, setParticipateInBonus] = useState(true)

  const handleAdd = async () => {
    if (!name || !abbreviation) return
    const newType: ClassType = {
      id: crypto.randomUUID(),
      name,
      abbreviation: abbreviation.substring(0, 3),
      pricePerClass: price,
      color,
      participateInBonus,
      sortOrder: classTypes.length,
    }
    await addType(newType)
    setName(''); setAbbreviation(''); setPrice(200); setShowForm(false)
  }

  return (
    <div className="p-4 pb-8 space-y-3">
      <h2 className="font-serif text-lg text-center">课时类型管理</h2>

      {classTypes.map((ct) => (
        <div key={ct.id} className="bg-white rounded-xl p-3 border border-warm-200 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: ct.color }} />
          <div className="flex-1">
            <div className="text-sm font-medium text-warm-800">{ct.name}</div>
            <div className="text-[10px] text-warm-400">
              {ct.abbreviation} · ¥{ct.pricePerClass}/节 · {ct.participateInBonus ? '参与提成' : '不计提成'}
            </div>
          </div>
          {!ct.id.startsWith('default-') && (
            <button onClick={() => deleteType(ct.id)} className="text-[10px] text-error px-2">删除</button>
          )}
        </div>
      ))}

      {showForm ? (
        <div className="bg-white rounded-xl p-3 border border-warm-200 space-y-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="名称（如：集训课）" className="w-full text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          <input value={abbreviation} onChange={(e) => setAbbreviation(e.target.value)} placeholder="缩写（如：集）" className="w-full text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          <input type="number" value={price} onChange={(e) => setPrice(parseInt(e.target.value))} placeholder="价格（元/节）" className="w-full text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-full h-10 rounded-lg cursor-pointer" />
          <label className="flex items-center gap-2 text-xs text-warm-600">
            <input type="checkbox" checked={participateInBonus} onChange={(e) => setParticipateInBonus(e.target.checked)} />
            参与超课时提成计算
          </label>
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
          + 添加新课程类型
        </button>
      )}
    </div>
  )
}
