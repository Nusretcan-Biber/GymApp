import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Dumbbell, Ruler, CalendarDays, User } from 'lucide-react'
import { useUI } from '../context/UIContext'

const TABS = [
  { label: 'Ana Sayfa', path: '/home', icon: Home },
  { label: 'Antrenman', path: '/training', icon: Dumbbell },
  { label: 'Ölçümler', path: '/measurements', icon: Ruler },
  { label: 'Aktiflik', path: '/activity', icon: CalendarDays },
  { label: 'Profil', path: '/profile', icon: User },
]

function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { qrOpen, scrollToTop } = useUI()

  if (qrOpen) return null

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-16 bg-base/80 backdrop-blur-xl border-t border-white/10 flex items-stretch z-40">
      {TABS.map(({ label, path, icon: Icon }) => {
        const active = pathname === path || pathname.startsWith(path + '/')
        const handleClick = () => {
          if (active) {
            scrollToTop()
          } else {
            navigate(path)
          }
        }
        return (
          <button
            key={path}
            type="button"
            onClick={handleClick}
            className={`relative flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors duration-200 ${
              active ? 'text-accent' : 'text-white/50 hover:text-white'
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{label}</span>
            {active && (
              <span className="absolute bottom-1.5 w-1.5 h-1.5 rounded-full bg-accent" />
            )}
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
