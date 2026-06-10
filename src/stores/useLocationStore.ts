import { create } from 'zustand'
import type { Location } from '../db/schema'
import * as locationStore from '../db/locationStore'

interface LocationState {
  locations: Location[]
  loading: boolean
  fetchAll: () => Promise<void>
  add: (loc: Location) => Promise<void>
  update: (id: string, updates: Partial<Location>) => Promise<void>
  remove: (id: string) => Promise<void>
}

export const useLocationStore = create<LocationState>((set) => ({
  locations: [],
  loading: false,

  fetchAll: async () => {
    set({ loading: true })
    const locs = await locationStore.fetchAllLocations()
    set({ locations: locs, loading: false })
  },

  add: async (loc) => {
    await locationStore.addLocation(loc)
    set((s) => ({ locations: [...s.locations, loc] }))
  },

  update: async (id, updates) => {
    await locationStore.updateLocation(id, updates)
    set((s) => ({
      locations: s.locations.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    }))
  },

  remove: async (id) => {
    await locationStore.deleteLocation(id)
    set((s) => ({ locations: s.locations.filter((l) => l.id !== id) }))
  },
}))
