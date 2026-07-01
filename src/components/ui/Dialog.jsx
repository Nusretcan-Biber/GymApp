import { createPortal } from 'react-dom'
import { useEffect, useState } from 'react'
import Button from './Button'

// AURORA — onay dialogu. BottomSheet gibi telefon çerçevesine PORTAL edilir ki
// kaydırılan sayfaya değil görünür ekranın ortasına oturur.
function Dialog({
  open,
  title,
  body,
  cancelText = 'Vazgeç',
  confirmText = 'Onayla',
  onCancel,
  onConfirm,
  danger = false,
}) {
  const [target, setTarget] = useState(null)
  useEffect(() => {
    setTarget(document.getElementById('app-scroll')?.parentElement ?? null)
  }, [])

  if (!open || !target) return null

  return createPortal(
    <div
      className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6"
      onClick={onCancel}
    >
      <div
        className="glass-strong w-full max-w-xs p-5"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <h2 className="text-lg font-semibold text-white">{title}</h2>
        )}
        {body && <div className="mt-2 text-sm text-white/70">{body}</div>}

        <div className="mt-5 flex gap-3">
          <Button variant="outline" full onClick={onCancel}>
            {cancelText}
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            full
            onClick={onConfirm}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </div>,
    target
  )
}

export default Dialog
