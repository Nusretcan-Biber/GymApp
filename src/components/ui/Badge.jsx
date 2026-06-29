const TONES = {
  success: 'bg-success/10 text-success',
  muted: 'bg-textsub/10 text-textsub',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
  info: 'bg-[#EBF5FB] text-[#2E86C1]',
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
