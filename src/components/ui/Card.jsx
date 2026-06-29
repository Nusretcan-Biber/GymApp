function Card({ onClick, className = '', children }) {
  const clickable = typeof onClick === 'function'

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl p-4 shadow-sm transition-colors duration-200 ${
        clickable ? 'cursor-pointer hover:bg-surface active:bg-surface' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card
