import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const showToast = useCallback((message, tone = 'success') => setToast({ id: Date.now(), message, tone }), [])
  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])
  return <ToastContext.Provider value={{ showToast }}><>{children}</>{toast && <div className={`creamora-toast creamora-toast-${toast.tone}`} role="status" aria-live="polite"><i className={toast.tone === 'error' ? 'bi bi-exclamation-circle' : 'bi bi-check-circle'} /><span>{toast.message}</span><button type="button" onClick={() => setToast(null)} aria-label="Dismiss notification"><i className="bi bi-x-lg" /></button></div>}</ToastContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast must be used within ToastProvider')
  return context
}
