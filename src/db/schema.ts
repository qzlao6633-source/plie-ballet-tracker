/* ═══════════════════════════════════════════
   PLIÉ DATABASE SCHEMA
   ═══════════════════════════════════════════ */

export interface ClassRecord {
  id: string
  date: string           // YYYY-MM-DD
  startTime: string      // HH:mm
  durationMinutes: number // 45 | 60 | 90 | 120
  classTypeId: string
  locationId: string
  reminderMinutes: number | null
  price: number
  createdAt: string       // ISO timestamp
  updatedAt: string       // ISO timestamp
}

export interface ClassType {
  id: string
  name: string
  abbreviation: string    // 2-3 chars for pill display
  color: string           // hex color
  pricePerClass: number   // 元/节
  participateInBonus: boolean
  sortOrder: number
}

export interface Location {
  id: string
  name: string
  shortName: string
}

export interface CommissionTier {
  id: string
  name: string            // e.g. "第 1 阶梯 · 61–70 节"
  minCount: number        // inclusive
  maxCount: number        // exclusive
  rates: Record<string, { type: 'fixed' | 'percent', value: number }> // classTypeId → rate
}

export interface AppSettings {
  bonusBaseCount: number        // default: 60
  bonusTiers: CommissionTier[]  // default: []
  monthlyGoal: number           // default: 80
  showProgressRing: boolean     // default: true
  darkMode: boolean             // default: false
  onboardingCompleted: boolean  // default: false
  reminderDefault: number | null // minutes, default: 15
  bonusTriggeredThisMonth: string | null // YYYY-MM of last trigger
}

export const DEFAULT_SETTINGS: AppSettings = {
  bonusBaseCount: 60,
  bonusTiers: [],
  monthlyGoal: 80,
  showProgressRing: true,
  darkMode: false,
  onboardingCompleted: false,
  reminderDefault: 15,
  bonusTriggeredThisMonth: null,
}

export const DEFAULT_CLASS_TYPES: ClassType[] = [
  { id: 'default-basic', name: '基础课', abbreviation: '基', color: '#E11D48', pricePerClass: 200, participateInBonus: true, sortOrder: 0 },
  { id: 'default-advanced', name: '进阶课', abbreviation: '进', color: '#8B5CF6', pricePerClass: 300, participateInBonus: true, sortOrder: 1 },
  { id: 'default-private', name: '私教课', abbreviation: '私', color: '#B8860B', pricePerClass: 500, participateInBonus: false, sortOrder: 2 },
  { id: 'default-choreo', name: '编舞课', abbreviation: '编', color: '#059669', pricePerClass: 400, participateInBonus: true, sortOrder: 3 },
]

export const DEFAULT_LOCATIONS: Location[] = [
  { id: 'default-loc-1', name: '朝阳路校区 A1 教室', shortName: '朝阳校' },
]
