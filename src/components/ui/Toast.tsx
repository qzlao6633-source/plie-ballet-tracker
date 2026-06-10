import { AnimatePresence, motion } from 'framer-motion'
import { useUIStore } from '../../stores/useUIStore'

const colors = {
  success: 'bg-success text-white',
  error: 'bg-error text-white',
  info: 'bg-warm-800 text-white',
}

export default function Toast() {
  const toasts = useUIStore((s) => s.toasts)
  const dismissToast = useUIStore((s) => s.dismissToast)

  return (
    <div className="fixed top-12 left-1/2 -translate-x-1/2 z-[2000] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10 }}
            className={`${colors[t.type]} px-4 py-2.5 rounded-xl text-sm font-medium shadow-lg pointer-events-auto cursor-pointer`}
            onClick={() => dismissToast(t.id)}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
