const VARIANTS = {
  primary: 'bg-accent text-white hover:opacity-90 active:opacity-80',
  outline:
    'bg-white text-textmain border border-disabled hover:bg-surface active:bg-surface',
  outlineAccent:
    'bg-white text-accent border border-accent hover:bg-accent/5 active:bg-accent/10',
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
    ? 'bg-disabled text-white cursor-not-allowed'
    : `${VARIANTS[variant] || VARIANTS.primary} cursor-pointer`

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`h-12 px-4 rounded-xl font-semibold transition-colors duration-200 ${
        full ? 'w-full' : ''
      } ${variantClasses} ${className}`}
    >
      {children}
    </button>
  )
}

export default Button
