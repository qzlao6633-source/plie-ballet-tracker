import { create } from 'zustand'

interface CelebrationState {
  lastTriggered: string | null
  setTriggered: (yearMonth: string) => void
  hasTriggeredThisMonth: (yearMonth: string) => boolean
}

export const useCelebrationStore = create<CelebrationState>((set, get) => ({
  lastTriggered: null,

  setTriggered: (yearMonth) => set({ lastTriggered: yearMonth }),

  hasTriggeredThisMonth: (yearMonth) => get().lastTriggered === yearMonth,
}))
