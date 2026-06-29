import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'
import QRPage from '../pages/QRPage'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [toastMessage, setToastMessage] = useState(null)
  const [qrOpen, setQrOpen] = useState(false)
  const toastTimer = useRef(null)

  const toast = useCallback((message) => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToastMessage(message)
    toastTimer.current = setTimeout(() => {
      setToastMessage(null)
      toastTimer.current = null
    }, 2500)
  }, [])

  const openQR = useCallback(() => setQrOpen(true), [])
  const closeQR = useCallback(() => setQrOpen(false), [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  return (
    <UIContext.Provider value={{ toastMessage, toast, qrOpen, openQR, closeQR }}>
      {children}

      {toastMessage && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-primary text-white text-sm shadow-lg">
          {toastMessage}
        </div>
      )}

      {qrOpen && (
        <div className="absolute inset-0 z-[60] bg-white overflow-y-auto">
          <QRPage />
        </div>
      )}
    </UIContext.Provider>
  )
}

export function useUI() {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('useUI must be used within UIProvider')
  return ctx
}
