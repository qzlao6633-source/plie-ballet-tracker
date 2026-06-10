interface TypeBarChartProps {
  data: { name: string; abbreviation: string; color: string; count: number }[]
}

export default function TypeBarChart({ data }: TypeBarChartProps) {
  const max = Math.max(...data.map((d) => d.count), 1)

  return (
    <div className="bg-white rounded-xl p-3 border border-warm-200">
      <div className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-3">课时类型分布</div>
      <div className="space-y-2">
        {data.map((d) => (
          <div key={d.name} className="flex items-center gap-2">
            <span className="text-[10px] text-warm-600 w-12 text-right flex-shrink-0">{d.name}</span>
            <div className="flex-1 h-2.5 bg-warm-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${(d.count / max) * 100}%`, backgroundColor: d.color }}
              />
            </div>
            <span className="text-[10px] text-warm-500 w-5 text-right flex-shrink-0">{d.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
