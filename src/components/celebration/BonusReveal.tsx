import { motion } from 'framer-motion'
import { useStatsStore } from '../../stores/useStatsStore'
import { useSettingsStore } from '../../stores/useSettingsStore'

export default function BonusReveal() {
  const stats = useStatsStore((s) => s.monthlyStats)
  const baseCount = useSettingsStore((s) => s.settings.bonusBaseCount)
  if (!stats) return null

  return (
    <div className="text-center px-6">
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
        className="text-5xl mb-3"
      >
        🎊
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <div className="font-serif text-5xl text-rose-200 mb-1">
          {stats.totalClasses}
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-4">
          节 · 本月课时
        </div>
        <p className="font-serif text-base italic text-gold-200 leading-relaxed mb-4">
          本月已超 {baseCount} 节<br />恭喜获得额外提成奖励
        </p>
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.4 }}
        className="bg-white/10 border border-white/15 rounded-xl p-4"
      >
        <div className="text-[10px] uppercase tracking-wide text-white/35 font-medium">
          超额奖励（第 {baseCount + 1}–{stats.totalClasses} 节）
        </div>
        <div className="font-serif text-3xl text-gold-200 mt-1 font-medium">
          +¥{stats.commissionBonus}
        </div>
      </motion.div>
    </div>
  )
}
