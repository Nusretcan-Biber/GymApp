import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
import { useEffect, useState } from 'react'

// AURORA — alttan açılan sayfa. Telefon çerçevesine (app-scroll'un parent'ı)
// PORTAL edilir ki `absolute inset-0` kaydırılan sayfaya değil GÖRÜNÜR ekrana
// oturur; böylece sheet her zaman ekranın altından tam açılır (FAB kalıbı).
function BottomSheet({ open, title, children, onClose }) {
  const [target, setTarget] = useState(null)
  useEffect(() => {
    setTarget(document.getElementById('app-scroll')?.parentElement ?? null)
  }, [])

  if (!target) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="absolute inset-0 z-[60] bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-strong absolute bottom-0 left-0 right-0 rounded-t-2xl px-4 pt-4 max-h-[85%] overflow-y-auto"
            style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'tween', duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-white">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Kapat"
                className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] -mr-2 text-white/70 hover:text-white cursor-pointer transition-colors duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    target
  )
}

export default BottomSheet
