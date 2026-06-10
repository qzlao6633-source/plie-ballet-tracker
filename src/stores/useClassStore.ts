import { create } from 'zustand'
import type { ClassRecord } from '../db/schema'
import * as classStore from '../db/classStore'

interface ClassState {
  classesByMonth: Record<string, ClassRecord[]>  // key: YYYY-MM
  loading: boolean
  fetchMonth: (yearMonth: string) => Promise<void>
  addClass: (record: ClassRecord) => Promise<void>
  updateClass: (id: string, updates: Partial<ClassRecord>) => Promise<void>
  deleteClass: (id: string) => Promise<void>
  copyWeek: (sourceDates: string[], targetDates: string[]) => Promise<void>
  getClassesForDate: (date: string) => ClassRecord[]
}

export const useClassStore = create<ClassState>((set, get) => ({
  classesByMonth: {},
  loading: false,

  fetchMonth: async (yearMonth) => {
    if (get().classesByMonth[yearMonth]) return
    set({ loading: true })
    const records = await classStore.fetchClassesByMonth(yearMonth)
    set((s) => ({ classesByMonth: { ...s.classesByMonth, [yearMonth]: records }, loading: false }))
  },

  addClass: async (record) => {
    await classStore.addClass(record)
    const month = record.date.substring(0, 7)
    set((s) => ({
      classesByMonth: {
        ...s.classesByMonth,
        [month]: [...(s.classesByMonth[month] || []), record],
      },
    }))
  },

  updateClass: async (id, updates) => {
    await classStore.updateClass(id, updates)
    set((s) => {
      const updated = { ...s.classesByMonth }
      for (const month of Object.keys(updated)) {
        updated[month] = updated[month].map((c) => (c.id === id ? { ...c, ...updates } : c))
      }
      return { classesByMonth: updated }
    })
  },

  deleteClass: async (id) => {
    await classStore.deleteClass(id)
    set((s) => {
      const updated = { ...s.classesByMonth }
      for (const month of Object.keys(updated)) {
        updated[month] = updated[month].filter((c) => c.id !== id)
      }
      return { classesByMonth: updated }
    })
  },

  copyWeek: async (sourceDates, targetDates) => {
    await classStore.copyWeekClasses(sourceDates, targetDates)
    // Refetch affected months
    const months = new Set(targetDates.map((d) => d.substring(0, 7)))
    for (const month of months) {
      const records = await classStore.fetchClassesByMonth(month)
      set((s) => ({ classesByMonth: { ...s.classesByMonth, [month]: records } }))
    }
  },

  getClassesForDate: (date) => {
    const month = date.substring(0, 7)
    return (get().classesByMonth[month] || []).filter((c) => c.date === date)
  },
}))
