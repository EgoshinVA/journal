import { ReactNode, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/shared/lib'
import { Button } from '../button/Button'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  className?: string
}

export function Modal({ open, onClose, title, children, className }: ModalProps) {
  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-ink-900/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          'relative z-10 bg-ink-50 border-2 border-ink-800 shadow-[6px_6px_0px_0px_rgba(0,0,0,0.8)]',
          'w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto',
          className,
        )}
      >
        <div className="flex items-center justify-between p-4 border-b-2 border-ink-800">
          <h2 className="font-mono text-sm font-medium text-ink-800 uppercase tracking-wider">
            {title}
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose} className="!px-2 !py-1">
            ✕
          </Button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
