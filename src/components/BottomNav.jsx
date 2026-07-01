import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Dumbbell, Ruler, CalendarDays, User } from 'lucide-react'
import { useUI } from '../context/UIContext'

const TABS = [
  { label: 'Ana Sayfa', path: '/home', icon: Home },
  { label: 'Antrenman', path: '/training', icon: Dumbbell },
  { label: 'Ölçümler', path: '/measurements', icon: Ruler },
  { label: 'Aktiflik', path: '/activity', icon: CalendarDays },
  { label: 'Profil', path: '/profile', icon: User },
]

// AURORA — yüzen buzlu-cam pill navigasyon. Tam-genişlik düz şerit yerine
// kenar boşluklu, yuvarlak, yumuşak gölgeli bir bar. Aktif sekme kayan
// violet parıltılı pill (framer-motion layoutId) ile vurgulanır.
function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { qrOpen, scrollToTop } = useUI()

  if (qrOpen) return null

  return (
    <div
      className="absolute bottom-0 left-0 right-0 z-40 px-4 pt-2 pointer-events-none"
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))' }}
    >
      <nav className="pointer-events-auto flex items-stretch h-[3.875rem] rounded-[24px] bg-white/[0.08] backdrop-blur-2xl border border-white/15 shadow-[0_10px_36px_-6px_rgba(0,0,0,0.7)]">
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
              aria-label={label}
              aria-current={active ? 'page' : undefined}
              className="relative flex-1 flex flex-col items-center justify-center gap-0.5 cursor-pointer"
            >
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-x-1.5 inset-y-1.5 rounded-[18px] bg-accent/20 border border-accent/40 shadow-[0_0_20px_-2px_rgba(124,92,255,0.55)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <Icon
                className={`relative w-[1.375rem] h-[1.375rem] transition-colors duration-200 ${
                  active
                    ? 'text-accent drop-shadow-[0_0_6px_rgba(124,92,255,0.7)]'
                    : 'text-white/45'
                }`}
              />
              <span
                className={`relative whitespace-nowrap text-[0.625rem] font-semibold tracking-tight transition-colors duration-200 ${
                  active ? 'text-white' : 'text-white/45'
                }`}
              >
                {label}
              </span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

export default BottomNav
