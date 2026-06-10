import AnimatedNumber from '../ui/AnimatedNumber'

interface KPICardProps {
  label: string
  value: number
  suffix?: string
  delta?: string
  highlight?: boolean
  prefix?: string
}

export default function KPICard({ label, value, suffix = '', delta, highlight, prefix = '' }: KPICardProps) {
  return (
    <div className="bg-white rounded-xl p-3 border border-warm-200">
      <div className="text-[10px] uppercase tracking-wide text-warm-400 font-medium">{label}</div>
      <div className={`font-serif text-[22px] mt-1 font-medium ${highlight ? 'text-rose-600' : 'text-warm-800'}`}>
        <AnimatedNumber value={value} prefix={prefix} suffix={suffix} />
      </div>
      {delta && <div className="text-[9px] text-success mt-0.5 font-medium">{delta}</div>}
    </div>
  )
}
