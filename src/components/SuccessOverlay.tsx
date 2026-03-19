import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface SuccessOverlayProps {
  show: boolean
  message?: string
  onDone: () => void
  delay?: number
}

const CONFETTI_COLORS = ['#FFCA28', '#42A5F5', '#66BB6A', '#FF7043', '#AB47BC']

export default function SuccessOverlay({
  show,
  message = '🎉 Правильно!',
  onDone,
  delay = 1200,
}: SuccessOverlayProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(onDone, delay)
      return () => clearTimeout(timer)
    }
  }, [show, delay, onDone])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
        >
          {/* Confetti */}
          {CONFETTI_COLORS.map((color, i) =>
            Array.from({ length: 6 }).map((_, j) => (
              <motion.div
                key={`${i}-${j}`}
                className="absolute w-4 h-4 rounded-full"
                style={{ backgroundColor: color }}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                }}
                animate={{
                  x: (Math.random() - 0.5) * 600,
                  y: (Math.random() - 0.5) * 400,
                  scale: [0, 1, 0],
                  rotate: Math.random() * 720,
                }}
                transition={{
                  duration: 1,
                  delay: Math.random() * 0.2,
                  ease: 'easeOut',
                }}
              />
            ))
          )}

          {/* Message bubble */}
          <motion.div
            className="bg-white rounded-4xl shadow-card-hover px-12 py-8 text-center"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 0.5, repeat: 1 }}
          >
            <div className="text-6xl mb-2">✅</div>
            <div className="text-game-2xl font-extrabold text-success">
              {message}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
