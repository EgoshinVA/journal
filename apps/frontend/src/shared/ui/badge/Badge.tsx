import { ReactNode } from 'react'
import { cn } from '@/shared/lib'

type BadgeVariant = 'default' | 'amber' | 'rust'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-ink-100 text-ink-700 border-ink-300',
  amber: 'bg-amber-100 text-amber-800 border-amber-300',
  rust: 'bg-rust-400/10 text-rust-600 border-rust-400/30',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block px-2 py-0.5 font-mono text-xs border',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
