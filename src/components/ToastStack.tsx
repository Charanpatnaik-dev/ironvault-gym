import { AnimatePresence, motion } from 'framer-motion'
import { Check, Info, X, AlertTriangle } from 'lucide-react'
import { useVault } from '../context/VaultContext'

export function ToastStack() {
  const { toasts, dismissToast } = useVault()

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-5 right-5 z-[120] flex w-[calc(100vw-2.5rem)] max-w-sm flex-col gap-2.5"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const Icon = toast.type === 'success' ? Check : toast.type === 'error' ? AlertTriangle : Info
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto flex items-start gap-3 border border-line-strong bg-surface-2 p-4 shadow-2xl"
              role="status"
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center ${
                  toast.type === 'success'
                    ? 'bg-lime text-bg'
                    : toast.type === 'error'
                      ? 'bg-danger/20 text-danger'
                      : 'bg-ink text-bg'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="flex-1 font-mono text-[0.75rem] leading-relaxed text-ink">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="-mr-1 -mt-1 flex h-8 w-8 items-center justify-center text-muted transition-colors hover:text-lime"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
