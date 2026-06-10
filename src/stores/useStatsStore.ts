import { create } from 'zustand'
import type { ClassRecord, ClassType, CommissionTier } from '../db/schema'
import { calculateCommission } from '../utils/commission'

export interface MonthlyStats {
  totalClasses: number
  totalHours: number
  totalIncome: number
  remainingWorkdays: number
  commissionEligible: number
  commissionBonus: number
  commissionTriggered: boolean
  tierDetails: { tierName: string; amount: number }[]
  typeDistribution: { name: string; abbreviation: string; color: string; count: number }[]
  locationDistribution: { name: string; count: number }[]
  completionRate: number
}

interface StatsState {
  monthlyStats: MonthlyStats | null
  computeMonth: (
    yearMonth: string,
    classes: ClassRecord[],
    classTypes: ClassType[],
    tiers: CommissionTier[],
    bonusBaseCount: number,
    monthlyGoal: number,
  ) => void
  clear: () => void
}

export const useStatsStore = create<StatsState>((set) => ({
  monthlyStats: null,

  computeMonth: (yearMonth, classes, classTypes, tiers, bonusBaseCount, monthlyGoal) => {
    const monthClasses = classes.filter((c) => c.date.startsWith(yearMonth))
    const totalClasses = monthClasses.length
    const totalHours = monthClasses.reduce((s, c) => s + c.durationMinutes, 0) / 60
    const totalIncome = monthClasses.reduce((s, c) => s + c.price, 0)

    const commResult = calculateCommission(monthClasses, classTypes, tiers, bonusBaseCount)

    // Type distribution
    const typeDist = classTypes.map((ct) => ({
      name: ct.name,
      abbreviation: ct.abbreviation,
      color: ct.color,
      count: monthClasses.filter((c) => c.classTypeId === ct.id).length,
    })).filter((d) => d.count > 0)

    // Location distribution
    const locMap = new Map<string, number>()
    monthClasses.forEach((c) => locMap.set(c.locationId, (locMap.get(c.locationId) || 0) + 1))
    const locationDistribution = Array.from(locMap.entries()).map(([id, count]) => ({
      name: id,
      count,
    }))

    // Remaining workdays (rough estimate: weekdays left in month)
    const now = new Date()
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    let remainingWorkdays = 0
    const cursor = new Date(now)
    while (cursor <= endOfMonth) {
      const day = cursor.getDay()
      if (day !== 0 && day !== 6) remainingWorkdays++
      cursor.setDate(cursor.getDate() + 1)
    }

    set({
      monthlyStats: {
        totalClasses,
        totalHours: Math.round(totalHours * 10) / 10,
        totalIncome,
        remainingWorkdays,
        commissionEligible: commResult.excessCount,
        commissionBonus: commResult.totalBonus,
        commissionTriggered: commResult.triggered,
        tierDetails: commResult.tierDetails,
        typeDistribution: typeDist,
        locationDistribution,
        completionRate: monthlyGoal > 0 ? Math.round((totalClasses / monthlyGoal) * 100) : 0,
      },
    })
  },

  clear: () => set({ monthlyStats: null }),
}))
