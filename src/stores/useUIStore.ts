import { create } from 'zustand'

export type Tab = 'calendar' | 'stats' | 'settings'
export type Sheet = 'addClass' | 'dateDetail' | 'copyWeek' | 'log' | null

interface Toast {
  id: string
  message: string
  type: 'success' | 'error' | 'info'
}

interface UIState {
  activeTab: Tab
  activeSheet: Sheet
  sheetParams: { date?: string; classId?: string }
  onboardingStep: number | null  // null = complete
  celebrationActive: boolean
  toasts: Toast[]
  navigate: (tab: Tab) => void
  openSheet: (sheet: Sheet, params?: { date?: string; classId?: string }) => void
  closeSheet: () => void
  setOnboardingStep: (step: number | null) => void
  triggerCelebration: () => void
  dismissCelebration: () => void
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void
  dismissToast: (id: string) => void
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'calendar',
  activeSheet: null,
  sheetParams: {},
  onboardingStep: 0, // Will be set correctly on init
  celebrationActive: false,
  toasts: [],

  navigate: (tab) => set({ activeTab: tab, activeSheet: null }),

  openSheet: (sheet, params = {}) => set({ activeSheet: sheet, sheetParams: params }),

  closeSheet: () => set({ activeSheet: null, sheetParams: {} }),

  setOnboardingStep: (step) => set({ onboardingStep: step }),

  triggerCelebration: () => set({ celebrationActive: true }),

  dismissCelebration: () => set({ celebrationActive: false }),

  showToast: (message, type = 'info') => {
    const id = crypto.randomUUID()
    set((s) => ({ toasts: [...s.toasts, { id, message, type }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 3000)
  },

  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))
