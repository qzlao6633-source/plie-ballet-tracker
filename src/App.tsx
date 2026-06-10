import { useEffect } from 'react'
import { useUIStore } from './stores/useUIStore'
import { useSettingsStore } from './stores/useSettingsStore'
import { useClassTypeStore } from './stores/useClassTypeStore'
import { useLocationStore } from './stores/useLocationStore'
import BottomTabBar from './components/ui/BottomTabBar'
import Toast from './components/ui/Toast'
import CalendarPage from './pages/CalendarPage'
import StatsPage from './pages/StatsPage'
import SettingsPage from './pages/SettingsPage'
import OnboardingFlow from './components/onboarding/OnboardingFlow'

export default function App() {
  const activeTab = useUIStore((s) => s.activeTab)
  const onboardingStep = useUIStore((s) => s.onboardingStep)
  const setOnboardingStep = useUIStore((s) => s.setOnboardingStep)
  const settings = useSettingsStore((s) => s.settings)
  const fetchClassTypes = useClassTypeStore((s) => s.fetchAll)
  const fetchLocations = useLocationStore((s) => s.fetchAll)

  useEffect(() => {
    if (settings.onboardingCompleted) {
      setOnboardingStep(null)
    } else {
      setOnboardingStep(0)
    }
  }, [])

  useEffect(() => {
    if (!onboardingStep) {
      fetchClassTypes()
      fetchLocations()
    }
  }, [onboardingStep])

  // Show onboarding if not completed
  if (onboardingStep !== null && onboardingStep !== undefined) {
    return <OnboardingFlow />
  }

  return (
    <div className="min-h-dvh flex flex-col bg-warm-50 max-w-lg mx-auto relative">
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeTab === 'calendar' && <CalendarPage />}
        {activeTab === 'stats' && <StatsPage />}
        {activeTab === 'settings' && <SettingsPage />}
      </div>
      <BottomTabBar />
      <Toast />
    </div>
  )
}
