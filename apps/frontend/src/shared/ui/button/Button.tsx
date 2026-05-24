import { ButtonHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/shared/lib'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-ink-800 text-amber-300 border-2 border-ink-800 shadow-hard hover:bg-ink-700 hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]',
  secondary:
    'bg-amber-300 text-ink-800 border-2 border-ink-800 shadow-hard hover:bg-amber-200 hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]',
  danger:
    'bg-rust-500 text-white border-2 border-ink-800 shadow-hard hover:bg-rust-600 hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]',
  ghost:
    'bg-transparent text-ink-700 border-2 border-transparent hover:border-ink-800 hover:bg-ink-50',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, className, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'font-sans font-medium transition-all duration-100 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0',
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            {children}
          </span>
        ) : (
          children
        )}
      </button>
    )
  },
)

Button.displayName = 'Button'
