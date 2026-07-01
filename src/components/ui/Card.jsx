function Card({ onClick, className = '', children }) {
  const clickable = typeof onClick === 'function'

  return (
    <div
      onClick={onClick}
      className={`glass p-4 transition-colors duration-200 ${
        clickable ? 'cursor-pointer hover:bg-white/15 active:bg-white/15' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
