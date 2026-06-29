function Toast({ message }) {
  if (!message) return null

  return (
    <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-primary text-white text-sm shadow-lg">
      {message}
    </div>
  )
}

export default Toast
