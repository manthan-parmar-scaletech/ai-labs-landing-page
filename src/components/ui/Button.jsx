import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  onClick,
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer select-none'

  const variants = {
    primary:
      'bg-primary text-white shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:shadow-xl',
    secondary:
      'bg-surface text-text border border-border hover:border-primary/50 hover:bg-primary-light',
    outline:
      'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    ghost:
      'text-muted hover:text-text hover:bg-surface',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm h-9',
    md: 'px-6 py-3 text-base h-11',
    lg: 'px-8 py-4 text-lg h-14',
    xl: 'px-10 py-5 text-xl h-16',
  }

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  )
}
