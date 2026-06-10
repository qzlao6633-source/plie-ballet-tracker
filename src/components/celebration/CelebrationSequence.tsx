import { useEffect } from 'react'
import { motion } from 'framer-motion'
import ConfettiOverlay from './ConfettiOverlay'
import BonusReveal from './BonusReveal'

interface CelebrationSequenceProps {
  onComplete: () => void
}

export default function CelebrationSequence({ onComplete }: CelebrationSequenceProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 4000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[1500] bg-warm-900 flex flex-col items-center justify-center"
      onClick={onComplete}
    >
      <ConfettiOverlay />
      <BonusReveal />
      <p className="text-[10px] text-white/20 absolute bottom-12">点击任意位置关闭</p>
    </motion.div>
  )
}
