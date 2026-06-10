import { useEffect } from 'react'
import TopBar from '../components/ui/TopBar'
import KPICard from '../components/stats/KPICard'
import ProgressRing from '../components/stats/ProgressRing'
import TypeBarChart from '../components/stats/TypeBarChart'
import CommissionDetail from '../components/stats/CommissionDetail'
import CelebrationSequence from '../components/celebration/CelebrationSequence'
import EmptyState from '../components/ui/EmptyState'
import { useCalendarStore } from '../stores/useCalendarStore'
import { useClassStore } from '../stores/useClassStore'
import { useStatsStore } from '../stores/useStatsStore'
import { useClassTypeStore } from '../stores/useClassTypeStore'
import { useSettingsStore } from '../stores/useSettingsStore'
import { useCelebrationStore } from '../stores/useCelebrationStore'
import { useUIStore } from '../stores/useUIStore'
import dayjs from 'dayjs'

export default function StatsPage() {
  const currentMonth = useCalendarStore((s) => s.currentMonth)
  const classesByMonth = useClassStore((s) => s.classesByMonth)
  const fetchMonth = useClassStore((s) => s.fetchMonth)
  const monthlyStats = useStatsStore((s) => s.monthlyStats)
  const computeMonth = useStatsStore((s) => s.computeMonth)
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const settings = useSettingsStore((s) => s.settings)
  const celebrationActive = useUIStore((s) => s.celebrationActive)
  const triggerCelebration = useUIStore((s) => s.triggerCelebration)
  const dismissCelebration = useUIStore((s) => s.dismissCelebration)
  const hasTriggeredThisMonth = useCelebrationStore((s) => s.hasTriggeredThisMonth)
  const setTriggered = useCelebrationStore((s) => s.setTriggered)

  useEffect(() => {
    fetchMonth(currentMonth)
  }, [currentMonth, fetchMonth])

  useEffect(() => {
    const monthClasses = classesByMonth[currentMonth] || []
    computeMonth(
      currentMonth,
      monthClasses,
      classTypes,
      settings.bonusTiers,
      settings.bonusBaseCount,
      settings.monthlyGoal,
    )
  }, [classesByMonth, currentMonth, classTypes, settings, computeMonth])

  // Check for celebration trigger
  useEffect(() => {
    if (monthlyStats?.commissionTriggered && !hasTriggeredThisMonth(currentMonth) && settings.onboardingCompleted) {
      setTriggered(currentMonth)
      triggerCelebration()
    }
  }, [monthlyStats?.commissionTriggered])

  if (!monthlyStats || monthlyStats.totalClasses === 0) {
    return (
      <div className="flex-1 flex flex-col">
        <TopBar title="月度统计" subtitle={dayjs(currentMonth).format('YYYY年M月')} />
        <EmptyState
          icon="📊"
          title="暂无统计数据"
          description="添加课时后，这里会展示月度统计和提成进度"
        />
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col">
      <TopBar
        title="月度统计"
        subtitle={`截至今日 · ${dayjs().format('YYYY年M月D日')}`}
      />

      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-2.5">
        {/* KPI Row */}
        <div className="grid grid-cols-2 gap-2">
          <KPICard label="总课时节数" value={monthlyStats.totalClasses} suffix="节" highlight />
          <KPICard label="总时长" value={monthlyStats.totalHours} suffix="小时" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <KPICard label="课酬收入" value={monthlyStats.totalIncome} prefix="¥" />
          <KPICard
            label="提成进度"
            value={monthlyStats.totalClasses}
            suffix={`/${settings.bonusBaseCount}`}
          />
        </div>

        {/* Progress Ring */}
        {settings.showProgressRing && (
          <div className="bg-white rounded-xl p-3 border border-warm-200 flex flex-col items-center">
            <div className="text-[10px] uppercase tracking-wide text-warm-400 font-medium mb-2">月度目标完成率</div>
            <ProgressRing percent={monthlyStats.completionRate} />
            <div className="text-[10px] text-warm-400 mt-1">
              {monthlyStats.totalClasses} / {settings.monthlyGoal} 节目标
            </div>
          </div>
        )}

        {/* Type Distribution */}
        {monthlyStats.typeDistribution.length > 0 && (
          <TypeBarChart data={monthlyStats.typeDistribution} />
        )}

        {/* Commission Detail */}
        {monthlyStats.commissionTriggered && <CommissionDetail />}
      </div>

      {/* Celebration Overlay */}
      {celebrationActive && <CelebrationSequence onComplete={dismissCelebration} />}
    </div>
  )
}
