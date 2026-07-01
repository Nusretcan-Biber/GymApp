const TONES = {
  success: 'bg-emerald-400/15 text-emerald-300',
  muted: 'bg-white/10 text-white/60',
  warning: 'bg-amber-400/15 text-amber-300',
  danger: 'bg-red-400/15 text-red-300',
  info: 'bg-sky-400/15 text-sky-300',
}

function Badge({ tone = 'muted', children, className = '' }) {
  const tones = TONES[tone] || TONES.muted

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${tones} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
