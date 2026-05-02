import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Card({ children, className, hover = false, glow = false }) {
  const base = cn(
    'bg-surface border border-border rounded-2xl p-6 relative overflow-hidden',
    glow && 'glow-sm',
    className,
  )

  if (hover) {
    return (
      <motion.div
        whileHover={{ y: -6, boxShadow: '0 24px 48px -12px rgba(0,0,0,0.12)' }}
        transition={{ duration: 0.25 }}
        className={base}
      >
        {children}
      </motion.div>
    )
  }

  return <div className={base}>{children}</div>
}
