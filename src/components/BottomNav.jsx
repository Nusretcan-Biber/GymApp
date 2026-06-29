import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Dumbbell, Ruler, Activity, User } from 'lucide-react'
import { useUI } from '../context/UIContext'

const TABS = [
  { label: 'Ana Sayfa', path: '/home', icon: Home },
  { label: 'Antrenman', path: '/training', icon: Dumbbell },
  { label: 'Ölçümler', path: '/measurements', icon: Ruler },
  { label: 'Aktiflik', path: '/activity', icon: Activity },
  { label: 'Profil', path: '/profile', icon: User },
]

function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { qrOpen } = useUI()

  if (qrOpen) return null

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex items-stretch z-40">
      {TABS.map(({ label, path, icon: Icon }) => {
        const active = pathname === path || pathname.startsWith(path + '/')
        return (
          <button
            key={path}
            type="button"
            onClick={() => navigate(path)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${
              active ? 'text-accent' : 'text-textsub hover:text-textmain'
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{label}</span>
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
