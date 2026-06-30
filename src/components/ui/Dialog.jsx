import Button from './Button'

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
  if (!open) return null

  return (
    <div
      className="absolute inset-0 z-[60] flex items-center justify-center bg-black/50 px-6"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-xs bg-white rounded-xl p-5 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <h2 className="text-lg font-semibold text-textmain">{title}</h2>
        )}
        {body && <div className="mt-2 text-sm text-textsub">{body}</div>}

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
    </div>
  )
}

export default Dialog
