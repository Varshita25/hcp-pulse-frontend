import { Sparkles, X } from 'lucide-react'

interface ToastProps {
  message: string
  onDismiss: () => void
}

function Toast({ message, onDismiss }: ToastProps) {
  return (
    <div
      role="status"
      className="pointer-events-auto flex max-w-sm items-start gap-3 rounded-xl border border-navy-400 bg-white px-4 py-3.5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.24)]"
    >
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-white">
        <Sparkles className="h-3.5 w-3.5" strokeWidth={2.5} />
      </div>
      <p className="flex-1 text-sm leading-relaxed text-navy-900">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-md p-0.5 text-navy-500 transition-colors hover:bg-navy-400 hover:text-navy-800"
      >
        <X className="h-3.5 w-3.5" strokeWidth={2.5} />
      </button>
    </div>
  )
}

export default Toast
