import { motion, AnimatePresence } from 'framer-motion'

interface ErrorShakeProps {
  show: boolean
  children: React.ReactNode
}

export default function ErrorShake({ show, children }: ErrorShakeProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={show ? 'shake' : 'idle'}
        animate={show ? { x: [-12, 12, -8, 8, -4, 4, 0] } : {}}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
