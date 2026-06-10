import { create } from 'zustand'
import type { AppSettings } from '../db/schema'
import { loadSettings, saveSettings } from '../db/settingsStore'

interface SettingsState {
  settings: AppSettings
  loading: boolean
  fetch: () => void
  update: (updates: Partial<AppSettings>) => void
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: loadSettings(),
  loading: false,

  fetch: () => {
    set({ settings: loadSettings() })
  },

  update: (updates) => {
    const updated = { ...get().settings, ...updates }
    saveSettings(updated)
    set({ settings: updated })
  },
}))
