import dayjs from 'dayjs'

interface TopBarProps {
  title?: string
  subtitle?: string
  showMonthNav?: boolean
  currentMonth?: string
  onPrevMonth?: () => void
  onNextMonth?: () => void
}

export default function TopBar({ title, subtitle, showMonthNav, currentMonth, onPrevMonth, onNextMonth }: TopBarProps) {
  const monthDisplay = currentMonth
    ? dayjs(currentMonth).format('YYYY · MMMM')
    : ''

  return (
    <div className="flex-shrink-0 bg-warm-900 text-white">
      {/* Status bar spacer */}
      <div className="h-7 flex items-center justify-between px-4 text-[10px] text-warm-400">
        <span>9:41</span>
        <span>●●● 100%</span>
      </div>

      <div className="px-4 pb-3">
        {showMonthNav ? (
          <div className="flex items-center justify-between">
            <h1 className="font-serif text-lg text-rose-200">{monthDisplay}</h1>
            <div className="flex items-center gap-2">
              <button onClick={onPrevMonth} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                <svg viewBox="0 0 12 12" fill="none" stroke="rgba(250,250,249,0.6)" strokeWidth="1.5" className="w-3 h-3">
                  <path d="M7 2L3 6L7 10" />
                </svg>
              </button>
              <button onClick={onNextMonth} className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center">
                <svg viewBox="0 0 12 12" fill="none" stroke="rgba(250,250,249,0.6)" strokeWidth="1.5" className="w-3 h-3">
                  <path d="M5 2L9 6L5 10" />
                </svg>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <h1 className="font-serif text-lg text-rose-200">{title || 'Plié'}</h1>
          </div>
        )}
        {subtitle && <p className="text-[10px] text-warm-400 mt-0.5">{subtitle}</p>}
      </div>
    </div>
  )
}
