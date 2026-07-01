import { useNavigate } from 'react-router-dom'
import {
  Dumbbell,
  Ruler,
  Crown,
  Flame,
  QrCode,
  Bell,
  User,
  ChevronRight,
} from 'lucide-react'
import { useUI } from '../context/UIContext'
import { user, activePackage, programs, measurements, activity } from '../data/mockData'
import Card from '../components/ui/Card'
import ProgressBar from '../components/ui/ProgressBar'

function HomePage() {
  const navigate = useNavigate()
  const { openQR, toast } = useUI()

  // Türetilenler
  const activeProgram = programs.find((p) => p.status === 'AKTİF')

  const latest = measurements.reduce((newest, m) =>
    new Date(m.date) > new Date(newest.date) ? m : newest
  )
  const weight = latest.measurements.find((x) => x.key === 'Vücut Ağırlığı')
  const weightText = weight ? `${weight.value} ${weight.unit}` : '—'
  const latestDate = latest.dateLabel ? latest.dateLabel.split('—')[0].trim() : latest.date

  // Kalan gün renk eşiği: >=30 yeşil / >=10 sarı / <10 kırmızı (28 → sarı)
  const daysLeft = activePackage.daysLeft
  const daysLeftColor =
    daysLeft >= 30 ? 'text-success' : daysLeft >= 10 ? 'text-warning' : 'text-danger'

  return (
    <div className="pb-4">
      {/* Modern gradient hero (üst bar + hoş geldin birleşik) */}
      <div className="sticky top-0 z-30 relative overflow-hidden rounded-b-[28px] bg-gradient-to-br from-primary via-secondary to-primary px-4 pt-4 pb-5">
        {/* Accent glow */}
        <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent blur-2xl opacity-25" />

        {/* Satır 1 — marka + aksiyonlar */}
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-accent rounded-xl p-1.5">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-bold tracking-wide">GYM APP</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Bildirimler"
              onClick={() => toast('Yeni bildirim yok')}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 cursor-pointer transition-colors duration-200 hover:bg-white/20"
            >
              <Bell className="w-6 h-6 text-white" />
            </button>
            <button
              type="button"
              aria-label="Profil"
              onClick={() => navigate('/profile')}
              className="flex items-center justify-center w-11 h-11 rounded-full bg-white/10 ring-2 ring-accent cursor-pointer transition-colors duration-200 hover:bg-white/20"
            >
              <User className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        {/* Satır 2 — hoş geldin */}
        <div className="relative mt-4">
          <h1 className="text-white text-2xl font-bold">
            {`Merhaba, ${user.firstName}! 💪`}
          </h1>
          <p className="mt-1 text-white/70 text-sm">Bugün harika görünüyorsun</p>
        </div>
      </div>

      {/* QR kartı (custom) */}
      <div className="px-4 pt-4">
        <div
          role="button"
          onClick={openQR}
          className="flex items-center gap-3 h-[100px] px-4 rounded-xl cursor-pointer bg-gradient-to-r from-[#E94560] to-[#C0392B] transition-transform duration-200 active:scale-[0.99]"
        >
          <QrCode className="w-12 h-12 text-white shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-lg">QR Kodunu Göster</p>
            <p className="text-white/90 text-[13px]">Turnikeden giriş için tıkla</p>
          </div>
          <ChevronRight className="w-7 h-7 text-white shrink-0" />
        </div>
      </div>

      {/* 2'li grid — satır 1 */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-2">
        {/* Antrenman */}
        <Card onClick={() => navigate('/training')} className="h-full flex flex-col">
          <div className="flex items-center gap-1.5 text-textsub">
            <Dumbbell className="w-4 h-4" />
            <span className="text-[13px]">Antrenman</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-textmain leading-snug">
            {activeProgram.name}
          </h3>
          <div className="mt-auto pt-3">
            <p className="text-[13px] text-textsub mb-1.5">
              {`Gün ${activeProgram.completedDays}/${activeProgram.totalDays}`}
            </p>
            <ProgressBar percent={activeProgram.progressPercent} />
          </div>
        </Card>

        {/* Son Ölçüm */}
        <Card onClick={() => navigate('/measurements')} className="h-full flex flex-col">
          <div className="flex items-center gap-1.5 text-textsub">
            <Ruler className="w-4 h-4" />
            <span className="text-[13px]">Son Ölçüm</span>
          </div>
          <p className="mt-1 text-[22px] font-semibold text-textmain">{weightText}</p>
          <div className="mt-auto pt-3">
            <p className="text-[13px] text-textsub">{latestDate}</p>
            <span
              role="button"
              onClick={(e) => {
                e.stopPropagation()
                navigate('/measurements/appointment')
              }}
              className="inline-block mt-1 text-[13px] font-semibold text-accent cursor-pointer"
            >
              Randevu Al →
            </span>
          </div>
        </Card>
      </div>

      {/* 2'li grid — satır 2 */}
      <div className="px-4 mt-2 grid grid-cols-2 gap-2">
        {/* Üyelik */}
        <Card onClick={() => navigate('/memberships')} className="h-full flex flex-col">
          <div className="flex items-center gap-1.5 text-textsub">
            <Crown className="w-4 h-4" />
            <span className="text-[13px]">Üyelik</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-textmain leading-snug">
            {activePackage.name}
          </h3>
          <p className={`mt-auto pt-3 text-[13px] font-semibold ${daysLeftColor}`}>
            {`${daysLeft} gün kaldı`}
          </p>
        </Card>

        {/* Aktiflik */}
        <Card onClick={() => navigate('/activity')} className="h-full flex flex-col">
          <div className="flex items-center gap-1.5 text-textsub">
            <Flame className="w-4 h-4" />
            <span className="text-[13px]">Aktiflik</span>
          </div>
          <h3 className="mt-1 text-lg font-semibold text-accent leading-snug">
            {`🔥 ${activity.currentStreak} Günlük Seri`}
          </h3>
          <p className="mt-auto pt-3 text-[13px] text-textsub">
            {`Bu ay ${activity.thisMonthDays} gün geldiniz`}
          </p>
        </Card>
      </div>
    </div>
  )
}

export default HomePage
