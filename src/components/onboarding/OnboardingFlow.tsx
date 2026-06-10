import { useState } from 'react'
import { useUIStore } from '../../stores/useUIStore'
import { useSettingsStore } from '../../stores/useSettingsStore'

const steps = [
  {
    emoji: '🩰',
    title: '欢迎使用 Plié',
    description: '专为芭蕾舞老师设计的课时管理工具。让我们快速设置你的工作空间。',
  },
  {
    emoji: '📍',
    title: '你的上课地点',
    description: '已为你预设了常见地点，你可以在设置中随时添加或修改。',
  },
  {
    emoji: '📲',
    title: '安装到主屏幕',
    description: '像原生 App 一样使用 Plié。支持离线课时记录和推送提醒。',
  },
]

export default function OnboardingFlow() {
  const [step, setStep] = useState(0)
  const setOnboardingStep = useUIStore((s) => s.setOnboardingStep)
  const updateSettings = useSettingsStore((s) => s.update)

  const handleComplete = () => {
    updateSettings({ onboardingCompleted: true })
    setOnboardingStep(null)
  }

  return (
    <div className="min-h-dvh flex flex-col bg-warm-900 text-white max-w-lg mx-auto">
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-6"
          style={{
            background: step === 0 ? 'rgba(225,29,72,0.15)' : step === 1 ? 'rgba(212,160,48,0.15)' : 'rgba(5,150,105,0.15)',
          }}
        >
          {steps[step].emoji}
        </div>

        <p className="text-[10px] uppercase tracking-[0.2em] text-rose-400 mb-2 font-medium">
          Step {step + 1} / 3
        </p>
        <h2 className="font-serif text-2xl mb-3">{steps[step].title}</h2>
        <p className="text-sm text-white/40 leading-relaxed max-w-[260px]">
          {steps[step].description}
        </p>

        {/* Dots */}
        <div className="flex gap-2 mt-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === step ? 'w-5 bg-rose-400' : 'w-1.5 bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="px-8 pb-12 space-y-3">
        {step < steps.length - 1 ? (
          <>
            <button
              onClick={() => setStep(step + 1)}
              className="w-full py-3 rounded-xl bg-rose-500 text-white font-medium text-sm active:scale-[0.98] transition-transform"
            >
              继续
            </button>
            <button
              onClick={handleComplete}
              className="w-full py-3 text-white/30 text-xs"
            >
              跳过设置
            </button>
          </>
        ) : (
          <button
            onClick={handleComplete}
            className="w-full py-3 rounded-xl bg-success text-white font-medium text-sm active:scale-[0.98] transition-transform"
          >
            开始使用 Plié
          </button>
        )}
      </div>
    </div>
  )
}
