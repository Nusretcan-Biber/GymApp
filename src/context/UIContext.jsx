import { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react'
import QRPage from '../pages/QRPage'
import Toast from '../components/ui/Toast'

const UIContext = createContext(null)

// Ana içerik scroll konteynerinin id'si (App.jsx'teki overflow-y-auto div).
export const APP_SCROLL_ID = 'app-scroll'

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

  const scrollToTop = useCallback(() => {
    const el = document.getElementById(APP_SCROLL_ID)
    if (el) el.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current)
    }
  }, [])

  return (
    <UIContext.Provider value={{ toastMessage, toast, qrOpen, openQR, closeQR, scrollToTop }}>
      {children}

      <Toast message={toastMessage} />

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
