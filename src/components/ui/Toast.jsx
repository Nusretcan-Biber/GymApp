function Toast({ message }) {
  if (!message) return null

  return (
    <div className="absolute bottom-[calc(5.5rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/15 text-white text-sm shadow-lg">
      {message}
    </div>
  )
}

export default Toast
