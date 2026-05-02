import { cn } from '../../utils/cn'

export default function Badge({ children, className, variant = 'default' }) {
  const variants = {
    default: 'bg-primary-light text-primary border border-primary/20',
    surface: 'bg-surface text-muted border border-border',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-400 dark:border-emerald-800',
    warning: 'bg-amber-50 text-amber-600 border border-amber-200 dark:bg-amber-950 dark:text-amber-400 dark:border-amber-800',
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold',
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
