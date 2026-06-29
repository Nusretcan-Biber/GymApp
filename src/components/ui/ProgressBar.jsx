function ProgressBar({ percent = 0, className = '' }) {
  const value = Math.min(100, Math.max(0, percent))

  return (
    <div className={`w-full h-1.5 rounded-full bg-[#E0E0E0] overflow-hidden ${className}`}>
      <div
        className="h-full rounded-full bg-accent transition-all duration-300"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export default ProgressBar
