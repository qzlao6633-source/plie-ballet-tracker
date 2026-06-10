import { useState } from 'react'
import { useSettingsStore } from '../../stores/useSettingsStore'
import { useClassTypeStore } from '../../stores/useClassTypeStore'
import type { CommissionTier } from '../../db/schema'

export default function CommissionTierEditor() {
  const settings = useSettingsStore((s) => s.settings)
  const updateSettings = useSettingsStore((s) => s.update)
  const classTypes = useClassTypeStore((s) => s.classTypes)

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState('')
  const [minCount, setMinCount] = useState(61)
  const [maxCount, setMaxCount] = useState(70)
  const [rates, setRates] = useState<Record<string, { type: 'fixed' | 'percent'; value: number }>>({})

  const bonusTypes = classTypes.filter((t) => t.participateInBonus)

  const handleAdd = () => {
    const newTier: CommissionTier = { id: crypto.randomUUID(), name, minCount, maxCount, rates: { ...rates } }
    updateSettings({ bonusTiers: [...settings.bonusTiers, newTier] })
    setName(''); setMinCount(maxCount + 1); setMaxCount(maxCount + 10); setRates({}); setShowForm(false)
  }

  const handleDelete = (id: string) => {
    updateSettings({ bonusTiers: settings.bonusTiers.filter((t) => t.id !== id) })
  }

  const toggleRate = (typeId: string, type: 'fixed' | 'percent', value: number) => {
    setRates((prev) => {
      const next = { ...prev }
      if (next[typeId]?.type === type && next[typeId]?.value === value) {
        delete next[typeId]
      } else {
        next[typeId] = { type, value }
      }
      return next
    })
  }

  return (
    <div className="p-4 pb-8 space-y-3">
      <h2 className="font-serif text-lg text-center">阶梯提成配置</h2>

      {/* Base count */}
      <div className="bg-white rounded-xl p-3 border border-warm-200">
        <div className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-1">免提成基础节数</div>
        <input
          type="number"
          value={settings.bonusBaseCount}
          onChange={(e) => updateSettings({ bonusBaseCount: parseInt(e.target.value) || 60 })}
          className="text-sm font-medium text-warm-800 bg-warm-50 rounded-lg px-3 py-2 w-24 outline-none"
        />
      </div>

      {/* Existing tiers */}
      {settings.bonusTiers.map((tier) => (
        <div key={tier.id} className="bg-white rounded-xl p-3 border border-warm-200">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium text-warm-700">{tier.name}</div>
            <button onClick={() => handleDelete(tier.id)} className="text-[10px] text-error">删除</button>
          </div>
          <div className="text-[10px] text-warm-400">
            {bonusTypes.map((bt) => {
              const rate = tier.rates[bt.id]
              return rate ? (
                <div key={bt.id} className="flex justify-between py-0.5">
                  <span>{bt.name}</span>
                  <span className="font-medium text-warm-600">
                    {rate.type === 'fixed' ? `+¥${rate.value}/节` : `+${rate.value}%/节`}
                  </span>
                </div>
              ) : null
            })}
          </div>
        </div>
      ))}

      {/* Add new tier */}
      {showForm ? (
        <div className="bg-white rounded-xl p-3 border border-warm-200 space-y-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="阶梯名称（如：第1阶梯）" className="w-full text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          <div className="flex gap-2">
            <input type="number" value={minCount} onChange={(e) => setMinCount(parseInt(e.target.value))} placeholder="起始节数" className="flex-1 text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
            <input type="number" value={maxCount} onChange={(e) => setMaxCount(parseInt(e.target.value))} placeholder="结束节数" className="flex-1 text-sm border border-warm-200 rounded-lg px-3 py-2 outline-none" />
          </div>

          <div className="text-[10px] uppercase tracking-wide text-warm-400 font-medium">各课型提成规则</div>
          {bonusTypes.map((bt) => (
            <div key={bt.id} className="flex items-center gap-2">
              <span className="text-xs text-warm-700 w-16">{bt.name}</span>
              <button
                onClick={() => toggleRate(bt.id, 'fixed', 200)}
                className={`text-[10px] px-2 py-1 rounded-lg border ${
                  rates[bt.id]?.type === 'fixed' && rates[bt.id]?.value === 200
                    ? 'bg-warm-900 text-rose-100 border-warm-900'
                    : 'text-warm-500 border-warm-200'
                }`}
              >
                +¥200/节
              </button>
              <button
                onClick={() => toggleRate(bt.id, 'percent', 20)}
                className={`text-[10px] px-2 py-1 rounded-lg border ${
                  rates[bt.id]?.type === 'percent' && rates[bt.id]?.value === 20
                    ? 'bg-warm-900 text-rose-100 border-warm-900'
                    : 'text-warm-500 border-warm-200'
                }`}
              >
                +20%/节
              </button>
            </div>
          ))}

          <div className="flex gap-2 pt-2">
            <button onClick={() => setShowForm(false)} className="flex-1 py-2 text-sm border border-warm-200 rounded-lg">取消</button>
            <button onClick={handleAdd} className="flex-1 py-2 text-sm bg-warm-900 text-rose-100 rounded-lg">添加阶梯</button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full py-3 rounded-xl border border-dashed border-warm-300 text-warm-500 text-sm"
        >
          + 添加新阶梯
        </button>
      )}
    </div>
  )
}
