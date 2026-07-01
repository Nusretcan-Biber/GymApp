const VARIANTS = {
  primary: 'bg-accent text-white hover:opacity-90 active:opacity-80',
  outline:
    'border border-white/20 text-white hover:bg-white/10 active:bg-white/10',
  outlineAccent:
    'border border-accent text-accent hover:bg-accent/10 active:bg-accent/10',
  danger: 'bg-danger text-white hover:opacity-90 active:opacity-80',
}

function Button({
  variant = 'primary',
  full = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  children,
}) {
  const variantClasses = disabled
    ? 'bg-white/10 text-white/40 cursor-not-allowed'
    : `${VARIANTS[variant] || VARIANTS.primary} cursor-pointer`

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`h-12 min-h-[44px] px-4 rounded-xl font-semibold transition-colors duration-200 ${
        full ? 'w-full' : ''
      } ${variantClasses} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
