import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

function Header({ title, showBack = false, right = null, variant = 'dark' }) {
  const navigate = useNavigate()
  const dark = variant === 'dark'

  return (
    <header
      className={`flex items-center h-14 px-2 ${
        dark ? 'bg-primary text-white' : 'bg-white text-textmain'
      }`}
    >
      <div className="w-11 flex justify-start">
        {showBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Geri"
            className={`flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200 ${
              dark ? 'hover:bg-white/10' : 'hover:bg-surface'
            }`}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}
      </div>

      <h1 className="flex-1 text-center text-lg font-semibold truncate px-2">
        {title}
      </h1>

      <div className="w-11 flex justify-end">{right}</div>
    </header>
  )
}

export default Header
