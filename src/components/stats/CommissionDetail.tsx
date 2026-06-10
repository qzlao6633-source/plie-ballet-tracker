import { useStatsStore } from '../../stores/useStatsStore'

export default function CommissionDetail() {
  const stats = useStatsStore((s) => s.monthlyStats)
  if (!stats || stats.commissionBonus === 0) return null

  return (
    <div className="bg-white rounded-xl p-3 border border-rose-200">
      <div className="text-[10px] uppercase tracking-wide text-rose-500 font-medium mb-2">提成明细</div>
      <div className="text-[10px] text-warm-500 mb-2">
        已超额 <span className="font-semibold text-rose-600">{stats.commissionEligible}</span> 节
      </div>
      {stats.tierDetails.map((t, i) => (
        <div key={i} className="flex justify-between text-xs py-1">
          <span className="text-warm-500">{t.tierName}</span>
          <span className="font-medium text-warm-700">+¥{t.amount}</span>
        </div>
      ))}
      <div className="flex justify-between text-sm pt-2 mt-2 border-t border-rose-100">
        <span className="font-medium text-warm-700">提成合计</span>
        <span className="font-serif text-lg font-medium text-rose-600">¥{stats.commissionBonus}</span>
      </div>
    </div>
  )
}
