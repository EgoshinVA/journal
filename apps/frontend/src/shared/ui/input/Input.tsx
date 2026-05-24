import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/shared/lib'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="font-mono text-xs font-medium text-ink-600 uppercase tracking-wider">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full px-3 py-2 font-sans text-sm text-ink-900 bg-ink-50 border-2 border-ink-300',
            'focus:outline-none focus:border-ink-800 transition-colors duration-100',
            error && 'border-rust-500 focus:border-rust-600',
            className,
          )}
          {...props}
        />
        {error && <span className="font-mono text-xs text-rust-500">{error}</span>}
      </div>
    )
  },
)

Input.displayName = 'Input'
