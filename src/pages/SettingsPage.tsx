import { useState } from 'react'
import TopBar from '../components/ui/TopBar'
import BottomSheet from '../components/ui/BottomSheet'
import ClassTypeEditor from '../components/settings/ClassTypeEditor'
import LocationEditor from '../components/settings/LocationEditor'
import CommissionTierEditor from '../components/settings/CommissionTierEditor'
import DataBackupRestore from '../components/settings/DataBackupRestore'
import { useClassTypeStore } from '../stores/useClassTypeStore'
import { useLocationStore } from '../stores/useLocationStore'
import { useSettingsStore } from '../stores/useSettingsStore'

type Sheet = 'classTypes' | 'locations' | 'commission' | 'backup' | null

export default function SettingsPage() {
  const [activeSheet, setActiveSheet] = useState<Sheet>(null)
  const classTypes = useClassTypeStore((s) => s.classTypes)
  const locations = useLocationStore((s) => s.locations)
  const settings = useSettingsStore((s) => s.settings)
  const updateSettings = useSettingsStore((s) => s.update)

  return (
    <div className="flex-1 flex flex-col">
      <TopBar title="设置" />

      <div className="flex-1 overflow-y-auto no-scrollbar p-3 space-y-3">
        {/* Class Config */}
        <div>
          <p className="text-[10px] uppercase tracking-wide text-rose-500 font-medium mb-2 px-1">课程配置</p>
          <div className="bg-white rounded-xl border border-warm-200 overflow-hidden">
            <button
              onClick={() => setActiveSheet('classTypes')}
              className="w-full flex items-center justify-between px-4 py-3 border-b border-warm-100 active:bg-warm-50"
            >
              <span className="text-sm text-warm-800">课时类型管理</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-warm-400">{classTypes.length} 种</span>
                <svg viewBox="0 0 8 12" className="w-2 h-3 text-warm-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l5 5-5 5" />
                </svg>
              </div>
            </button>
            <button
              onClick={() => setActiveSheet('locations')}
              className="w-full flex items-center justify-between px-4 py-3 active:bg-warm-50"
            >
              <span className="text-sm text-warm-800">上课地点管理</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-warm-400">{locations.length} 个</span>
                <svg viewBox="0 0 8 12" className="w-2 h-3 text-warm-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l5 5-5 5" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Commission Config */}
        <div>
          <p className="text-[10px] uppercase tracking-wide text-rose-500 font-medium mb-2 px-1">提成规则</p>
          <div className="bg-white rounded-xl border border-warm-200 overflow-hidden">
            <button
              onClick={() => setActiveSheet('commission')}
              className="w-full flex items-center justify-between px-4 py-3 active:bg-warm-50"
            >
              <span className="text-sm text-warm-800">阶梯提成配置</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-warm-400">{settings.bonusTiers.length ? '已配置' : '未配置'}</span>
                <svg viewBox="0 0 8 12" className="w-2 h-3 text-warm-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1 1l5 5-5 5" />
                </svg>
              </div>
            </button>
          </div>
        </div>

        {/* Goals & Display */}
        <div>
          <p className="text-[10px] uppercase tracking-wide text-rose-500 font-medium mb-2 px-1">目标 & 外观</p>
          <div className="bg-white rounded-xl border border-warm-200 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-warm-100">
              <div>
                <span className="text-sm text-warm-800">月度目标课时</span>
              </div>
              <input
                type="number"
                value={settings.monthlyGoal}
                onChange={(e) => updateSettings({ monthlyGoal: parseInt(e.target.value) || 80 })}
                className="text-sm font-medium text-warm-800 bg-warm-50 rounded-lg px-3 py-1.5 w-20 text-center outline-none"
              />
            </div>
            <div className="flex items-center justify-between px-4 py-3 border-b border-warm-100">
              <span className="text-sm text-warm-800">深色模式</span>
              <button
                onClick={() => updateSettings({ darkMode: !settings.darkMode })}
                className={`w-10 h-6 rounded-full transition-colors relative ${settings.darkMode ? 'bg-rose-500' : 'bg-warm-300'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${settings.darkMode ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-sm text-warm-800">完成率进度环</span>
              <button
                onClick={() => updateSettings({ showProgressRing: !settings.showProgressRing })}
                className={`w-10 h-6 rounded-full transition-colors relative ${settings.showProgressRing ? 'bg-rose-500' : 'bg-warm-300'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${settings.showProgressRing ? 'right-0.5' : 'left-0.5'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Data */}
        <div>
          <p className="text-[10px] uppercase tracking-wide text-rose-500 font-medium mb-2 px-1">数据</p>
          <div className="bg-white rounded-xl border border-warm-200 overflow-hidden">
            <button
              onClick={() => setActiveSheet('backup')}
              className="w-full flex items-center justify-between px-4 py-3 active:bg-warm-50"
            >
              <span className="text-sm text-warm-800">导出 / 导入数据</span>
              <svg viewBox="0 0 8 12" className="w-2 h-3 text-warm-400" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M1 1l5 5-5 5" />
              </svg>
            </button>
          </div>
        </div>

        <p className="text-center text-[10px] text-warm-400 py-4">
          Plié · Ballet Class Tracker · v2.0
        </p>
      </div>

      {/* Sheets */}
      <BottomSheet open={activeSheet === 'classTypes'} onClose={() => setActiveSheet(null)}>
        <ClassTypeEditor />
      </BottomSheet>
      <BottomSheet open={activeSheet === 'locations'} onClose={() => setActiveSheet(null)}>
        <LocationEditor />
      </BottomSheet>
      <BottomSheet open={activeSheet === 'commission'} onClose={() => setActiveSheet(null)}>
        <CommissionTierEditor />
      </BottomSheet>
      <BottomSheet open={activeSheet === 'backup'} onClose={() => setActiveSheet(null)}>
        <DataBackupRestore />
      </BottomSheet>
    </div>
  )
}
