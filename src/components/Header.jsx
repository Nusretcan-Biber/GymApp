import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'

// AURORA — geçişsiz/şeffaf başlık. Ana sayfadaki üst satırla aynı mantık:
// düz şerit veya alt çizgi yok; başlık doğrudan aurora zemin üzerinde akar.
// Geri butonu ana sayfadaki ikon butonlarıyla aynı cam-yuvarlak dilde.
function Header({ title, showBack = false, right = null }) {
  const navigate = useNavigate()

  return (
    <header className="flex items-center h-14 px-2 pt-2 text-white">
      <div className="min-w-[44px] flex justify-start">
        {showBack && (
          <motion.button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Geri"
            whileTap={{ scale: 0.9 }}
            className="glass flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>
        )}
      </div>

      <h1 className="flex-1 min-w-0 text-center text-lg font-semibold truncate px-2">
        {title}
      </h1>

      <div className="min-w-[44px] flex justify-end">{right}</div>
    </header>
  )
}

export default Header
