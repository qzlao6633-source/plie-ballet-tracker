interface ProgressRingProps {
  percent: number
  size?: number
}

export default function ProgressRing({ percent, size = 80 }: ProgressRingProps) {
  const radius = (size - 8) / 2
  const circumference = 2 * Math.PI * radius
  const dashLength = (percent / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#E7E5E4" strokeWidth="6"
        />
        <circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="#E11D48" strokeWidth="6"
          strokeDasharray={`${dashLength} ${circumference - dashLength}`}
          strokeDashoffset="0"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          strokeLinecap="round"
        />
      </svg>
      <div className="font-serif text-2xl text-warm-800 font-medium mt-1">{percent}%</div>
    </div>
  )
}
