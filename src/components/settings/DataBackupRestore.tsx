import { useRef } from 'react'
import { db } from '../../db'
import { loadSettings, saveSettings } from '../../db/settingsStore'
import { useUIStore } from '../../stores/useUIStore'
import { useClassStore } from '../../stores/useClassStore'
import { useClassTypeStore } from '../../stores/useClassTypeStore'
import { useLocationStore } from '../../stores/useLocationStore'

export default function DataBackupRestore() {
  const showToast = useUIStore((s) => s.showToast)
  const fetchAll = useClassStore((s) => s.fetchMonth)
  const fetchTypes = useClassTypeStore((s) => s.fetchAll)
  const fetchLocations = useLocationStore((s) => s.fetchAll)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleExport = async () => {
    try {
      const classes = await db.classes.toArray()
      const classTypes = await db.classTypes.toArray()
      const locations = await db.locations.toArray()
      const settings = loadSettings()

      const data = { version: '2.0', exportedAt: new Date().toISOString(), classes, classTypes, locations, settings }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = `plie-backup-${new Date().toISOString().substring(0, 10)}.json`
      a.click()
      URL.revokeObjectURL(url)

      showToast('数据导出成功', 'success')
    } catch {
      showToast('导出失败，请重试', 'error')
    }
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      const text = await file.text()
      const data = JSON.parse(text)

      if (!data.version || !data.classes || !data.classTypes || !data.locations) {
        showToast('无效的备份文件', 'error')
        return
      }

      // Clear existing data
      await db.classes.clear()
      await db.classTypes.clear()
      await db.locations.clear()

      // Import data
      await db.classes.bulkAdd(data.classes)
      await db.classTypes.bulkAdd(data.classTypes)
      await db.locations.bulkAdd(data.locations)
      saveSettings(data.settings)

      // Refresh stores
      const now = new Date().toISOString().substring(0, 7)
      await fetchAll(now)
      await fetchTypes()
      await fetchLocations()

      showToast(`导入成功：${data.classes.length} 条课时记录`, 'success')
    } catch {
      showToast('导入失败，请检查文件格式', 'error')
    }
  }

  return (
    <div className="p-4 pb-8 space-y-4">
      <h2 className="font-serif text-lg text-center">数据备份与恢复</h2>

      <div className="bg-white rounded-xl p-4 border border-warm-200 text-center space-y-3">
        <p className="text-xs text-warm-500">导出所有课时记录、课程类型、地点和设置为 JSON 文件，可用于备份或迁移到新设备。</p>
        <button
          onClick={handleExport}
          className="w-full py-3 rounded-xl bg-warm-900 text-rose-100 text-sm font-medium active:scale-[0.98] transition-transform"
        >
          导出数据 (JSON)
        </button>
      </div>

      <div className="bg-white rounded-xl p-4 border border-warm-200 text-center space-y-3">
        <p className="text-xs text-warm-500">从之前导出的 JSON 文件恢复数据。注意：当前数据将被覆盖。</p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-3 rounded-xl border-2 border-warm-300 text-warm-600 text-sm font-medium active:scale-[0.98] transition-transform"
        >
          选择文件导入
        </button>
      </div>
    </div>
  )
}
