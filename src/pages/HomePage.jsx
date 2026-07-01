import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Dumbbell, Ruler, Crown, Flame, QrCode, Bell, User, ChevronRight } from 'lucide-react'
import { container, item, tap, Counter } from '../lib/motion'
import AuroraBackground from '../components/AuroraBackground'
import ProgressBar from '../components/ui/ProgressBar'
import { useUI } from '../context/UIContext'
import { user, activePackage, programs, measurements, activity } from '../data/mockData'

function HomePage() {
  const navigate = useNavigate()
  const { openQR, toast } = useUI()

  const activeProgram = programs.find((p) => p.status === 'AKTİF')

  const latestMeasurement = measurements
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))[0]
  const weightVal =
    latestMeasurement?.measurements.find((x) => x.key === 'Vücut Ağırlığı')?.value ?? 0

  const daysLeft = activePackage.daysLeft
  const daysLeftColor =
    daysLeft >= 30 ? 'text-emerald-400' : daysLeft >= 10 ? 'text-amber-400' : 'text-red-400'

  return (
    <div className="relative min-h-full bg-base overflow-hidden px-4 pb-28">
      <AuroraBackground />

      <motion.div variants={container} initial="hidden" animate="show" className="relative z-10">
        {/* Üst satır */}
        <motion.div variants={item} className="flex items-center justify-between pt-5">
          <div className="flex items-center gap-2">
            <div className="bg-accent rounded-xl p-1.5">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold tracking-wide">GYM APP</span>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              aria-label="Bildirimler"
              whileTap={{ scale: 0.9 }}
              onClick={() => toast('Yeni bildirim yok')}
              className="glass flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full cursor-pointer"
            >
              <Bell className="w-6 h-6 text-white" />
            </motion.button>
            <motion.button
              type="button"
              aria-label="Profil"
              whileTap={{ scale: 0.9 }}
              onClick={() => navigate('/profile')}
              className="glass flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full cursor-pointer ring-2 ring-accent"
            >
              <User className="w-6 h-6 text-white" />
            </motion.button>
          </div>
        </motion.div>

        {/* Karşılama */}
        <motion.div variants={item} className="pt-5">
          <h1 className="text-white text-2xl font-bold">{`Merhaba, ${user.firstName}! 💪`}</h1>
          <p className="mt-1 text-white/60 text-sm">Bugün harika görünüyorsun</p>
        </motion.div>

        {/* QR */}
        <motion.div
          variants={item}
          whileTap={tap}
          role="button"
          onClick={openQR}
          className="mt-5 flex items-center gap-3 h-[6rem] px-4 rounded-2xl cursor-pointer bg-accent/85 backdrop-blur-xl border border-white/25 shadow-xl shadow-accent/40"
        >
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="shrink-0"
          >
            <QrCode className="w-11 h-11 text-white" />
          </motion.div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-lg">QR Kodunu Göster</p>
            <p className="text-white/90 text-[0.8125rem]">Turnikeden giriş için tıkla</p>
          </div>
          <ChevronRight className="w-7 h-7 text-white shrink-0" />
        </motion.div>

        {/* 4 kart */}
        <div className="mt-4 grid grid-cols-2 gap-3 auto-rows-fr">
          {/* Antrenman */}
          <motion.div
            variants={item}
            whileTap={tap}
            onClick={() => navigate('/training')}
            className="glass p-4 cursor-pointer h-full flex flex-col"
          >
            <div className="flex items-center gap-1.5 text-white/60">
              <Dumbbell className="w-4 h-4" />
              <span className="text-[0.6875rem] font-bold uppercase tracking-wider">Antrenman</span>
            </div>
            <p className="text-sm font-semibold text-white leading-tight line-clamp-2 mt-1">
              {activeProgram.name}
            </p>
            <p className="text-[0.75rem] text-white/60 mt-0.5">
              Gün {activeProgram.completedDays}/{activeProgram.totalDays}
            </p>
            <div className="mt-auto pt-3">
              <ProgressBar percent={activeProgram.progressPercent} />
            </div>
          </motion.div>

          {/* Ölçüm */}
          <motion.div
            variants={item}
            whileTap={tap}
            onClick={() => navigate('/measurements')}
            className="glass p-4 cursor-pointer h-full flex flex-col"
          >
            <div className="flex items-center gap-1.5 text-white/60">
              <Ruler className="w-4 h-4" />
              <span className="text-[0.6875rem] font-bold uppercase tracking-wider">Ölçüm</span>
            </div>
            <p className="text-[0.75rem] text-white/60 mt-1">Vücut Ağırlığı</p>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-2xl font-bold text-white">
                <Counter end={weightVal} decimals={Number.isInteger(weightVal) ? 0 : 1} />
              </span>
              <span className="text-sm font-semibold text-white/60">kg</span>
            </div>
            <p className="text-[0.75rem] text-white/60 mt-0.5">{latestMeasurement?.dateLabel}</p>
            <div className="mt-auto pt-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  navigate('/measurements/appointment')
                }}
                className="text-accent text-[0.8125rem] font-semibold cursor-pointer"
              >
                Randevu Al
              </button>
            </div>
          </motion.div>

          {/* Üyelik */}
          <motion.div
            variants={item}
            whileTap={tap}
            onClick={() => navigate('/memberships')}
            className="glass p-4 cursor-pointer h-full flex flex-col"
          >
            <div className="flex items-center gap-1.5 text-white/60">
              <Crown className="w-4 h-4" />
              <span className="text-[0.6875rem] font-bold uppercase tracking-wider">Üyelik</span>
            </div>
            <p className="text-sm font-semibold text-white leading-tight line-clamp-2 mt-1">
              {activePackage.name}
            </p>
            <div className="mt-auto pt-3">
              <div className={`flex items-baseline gap-1 ${daysLeftColor}`}>
                <span className="text-2xl font-bold">
                  <Counter end={daysLeft} />
                </span>
                <span className="text-[0.75rem] font-semibold">gün kaldı</span>
              </div>
            </div>
          </motion.div>

          {/* Aktiflik */}
          <motion.div
            variants={item}
            whileTap={tap}
            onClick={() => navigate('/activity')}
            className="glass p-4 cursor-pointer h-full flex flex-col"
          >
            <div className="flex items-center gap-1.5 text-white/60">
              <Flame className="w-4 h-4" />
              <span className="text-[0.6875rem] font-bold uppercase tracking-wider">Aktiflik</span>
            </div>
            <div className="flex items-baseline gap-1.5 mt-1">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="text-xl"
              >
                🔥
              </motion.span>
              <span className="text-2xl font-bold text-accent">
                <Counter end={activity.currentStreak} />
              </span>
            </div>
            <p className="text-[0.75rem] text-white/60 mt-auto pt-3">
              Bu ay <Counter end={activity.thisMonthDays} /> gün
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default HomePage
