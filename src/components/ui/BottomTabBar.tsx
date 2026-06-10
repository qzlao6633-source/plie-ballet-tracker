import { useUIStore, type Tab } from '../../stores/useUIStore'

const tabs: { key: Tab; label: string; icon: JSX.Element }[] = [
  {
    key: 'calendar',
    label: '日历',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <rect x="2" y="4" width="16" height="14" rx="2" />
        <path d="M6 2v4M14 2v4M2 10h16" />
      </svg>
    ),
  },
  {
    key: 'stats',
    label: '统计',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <polyline points="2,14 6,8 10,12 14,4 18,8" />
      </svg>
    ),
  },
  {
    key: 'settings',
    label: '设置',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
        <circle cx="10" cy="10" r="3" />
        <path d="M10 2v3M10 15v3M3.5 6.5l2.5 1.5M14 12l2.5 1.5M3.5 13.5l2.5-1.5M14 8l2.5-1.5" />
      </svg>
    ),
  },
]

export default function BottomTabBar() {
  const activeTab = useUIStore((s) => s.activeTab)
  const navigate = useUIStore((s) => s.navigate)
  const openSheet = useUIStore((s) => s.openSheet)

  return (
    <div className="flex-shrink-0 bg-white border-t border-warm-200 safe-bottom">
      <div className="flex items-center justify-around py-1.5 relative">
        {tabs.slice(0, 2).map((tab) => (
          <button
            key={tab.key}
            onClick={() => navigate(tab.key)}
            className="flex flex-col items-center gap-0.5 py-1 px-4 min-w-[64px]"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <span className={activeTab === tab.key ? 'text-rose-500' : 'text-warm-400'}>
              {tab.icon}
            </span>
            <span className={`text-[10px] font-medium ${activeTab === tab.key ? 'text-rose-500' : 'text-warm-400'}`}>
              {tab.label}
            </span>
          </button>
        ))}

        {/* FAB */}
        <button
          onClick={() => openSheet('addClass')}
          className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg active:scale-95 transition-transform -mt-5"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
            <line x1="10" y1="3" x2="10" y2="17" />
            <line x1="3" y1="10" x2="17" y2="10" />
          </svg>
        </button>

        {tabs.slice(2).map((tab) => (
          <button
            key={tab.key}
            onClick={() => navigate(tab.key)}
            className="flex flex-col items-center gap-0.5 py-1 px-4 min-w-[64px]"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <span className={activeTab === tab.key ? 'text-rose-500' : 'text-warm-400'}>
              {tab.icon}
            </span>
            <span className={`text-[10px] font-medium ${activeTab === tab.key ? 'text-rose-500' : 'text-warm-400'}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
