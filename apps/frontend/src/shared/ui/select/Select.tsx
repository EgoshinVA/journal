import { SelectHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/shared/lib'

interface SelectOption {
  value: string | number
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: SelectOption[]
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, className, id, ...props }, ref) => {
    const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={selectId} className="font-mono text-xs font-medium text-ink-600 uppercase tracking-wider">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={cn(
            'w-full px-3 py-2 font-sans text-sm text-ink-900 bg-ink-50 border-2 border-ink-300',
            'focus:outline-none focus:border-ink-800 transition-colors duration-100',
            'appearance-none cursor-pointer',
            error && 'border-rust-500 focus:border-rust-600',
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <span className="font-mono text-xs text-rust-500">{error}</span>}
      </div>
    )
  },
)

Select.displayName = 'Select'
