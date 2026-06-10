import { create } from 'zustand'
import type { ClassType } from '../db/schema'
import * as classTypeStore from '../db/classTypeStore'

interface ClassTypeState {
  classTypes: ClassType[]
  loading: boolean
  fetchAll: () => Promise<void>
  addType: (type: ClassType) => Promise<void>
  updateType: (id: string, updates: Partial<ClassType>) => Promise<void>
  deleteType: (id: string) => Promise<void>
}

export const useClassTypeStore = create<ClassTypeState>((set) => ({
  classTypes: [],
  loading: false,

  fetchAll: async () => {
    set({ loading: true })
    const types = await classTypeStore.fetchAllClassTypes()
    set({ classTypes: types, loading: false })
  },

  addType: async (type) => {
    await classTypeStore.addClassType(type)
    set((s) => ({ classTypes: [...s.classTypes, type] }))
  },

  updateType: async (id, updates) => {
    await classTypeStore.updateClassType(id, updates)
    set((s) => ({
      classTypes: s.classTypes.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }))
  },

  deleteType: async (id) => {
    await classTypeStore.deleteClassType(id)
    set((s) => ({ classTypes: s.classTypes.filter((t) => t.id !== id) }))
  },
}))
