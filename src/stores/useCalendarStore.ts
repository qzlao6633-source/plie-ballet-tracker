import { create } from 'zustand'
import dayjs from 'dayjs'

interface CalendarState {
  currentMonth: string  // YYYY-MM
  selectedDate: string | null
  goToMonth: (month: string) => void
  goToToday: () => void
  prevMonth: () => void
  nextMonth: () => void
  selectDate: (date: string | null) => void
}

export const useCalendarStore = create<CalendarState>((set, get) => ({
  currentMonth: dayjs().format('YYYY-MM'),
  selectedDate: null,

  goToMonth: (month) => set({ currentMonth: month }),
  goToToday: () => set({ currentMonth: dayjs().format('YYYY-MM'), selectedDate: dayjs().format('YYYY-MM-DD') }),
  prevMonth: () => {
    const prev = dayjs(get().currentMonth).subtract(1, 'month').format('YYYY-MM')
    set({ currentMonth: prev, selectedDate: null })
  },
  nextMonth: () => {
    const next = dayjs(get().currentMonth).add(1, 'month').format('YYYY-MM')
    set({ currentMonth: next, selectedDate: null })
  },
  selectDate: (date) => set({ selectedDate: date }),
}))
