import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { useEffect, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useAppDispatch, useAppSelector } from '@/app/store/hooks'
import { cn } from '@/shared/lib'

type ToastType = 'success' | 'error' | 'info'

interface Toast {
  id: string
  message: string
  type: ToastType
}

interface ToastState {
  toasts: Toast[]
}

const toastSlice = createSlice({
  name: 'toast',
  initialState: { toasts: [] } as ToastState,
  reducers: {
    addToast(state, action: PayloadAction<Omit<Toast, 'id'>>) {
      state.toasts.push({ ...action.payload, id: Date.now().toString() })
    },
    removeToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload)
    },
  },
})

export const toastActions = toastSlice.actions
export const toastReducer = toastSlice.reducer

export function useToast() {
  const dispatch = useAppDispatch()

  return {
    success: (message: string) => dispatch(toastActions.addToast({ message, type: 'success' })),
    error: (message: string) => dispatch(toastActions.addToast({ message, type: 'error' })),
    info: (message: string) => dispatch(toastActions.addToast({ message, type: 'info' })),
  }
}

const typeStyles: Record<ToastType, string> = {
  success: 'bg-ink-800 border-amber-400 text-amber-300',
  error: 'bg-rust-500 border-rust-400 text-white',
  info: 'bg-ink-700 border-ink-500 text-ink-100',
}

const typeIcon: Record<ToastType, string> = {
  success: '✓',
  error: '✕',
  info: 'i',
}

function ToastItem({ toast }: { toast: Toast }) {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const timer = setTimeout(() => dispatch(toastActions.removeToast(toast.id)), 4000)
    return () => clearTimeout(timer)
  }, [toast.id, dispatch])

  return (
    <div
      className={cn(
        'flex items-start gap-3 px-4 py-3 border-2 shadow-hard font-sans text-sm min-w-64 max-w-sm',
        typeStyles[toast.type],
      )}
    >
      <span className="font-mono font-bold shrink-0">{typeIcon[toast.type]}</span>
      <span className="flex-1">{toast.message}</span>
      <button
        onClick={() => dispatch(toastActions.removeToast(toast.id))}
        className="opacity-70 hover:opacity-100 font-mono text-xs shrink-0"
      >
        ✕
      </button>
    </div>
  )
}

export function ToastContainer(): ReactNode {
  const toasts = useAppSelector((state) => state.toast.toasts)

  if (!toasts.length) return null

  return createPortal(
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} />
      ))}
    </div>,
    document.body,
  )
}
