import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Calendar, Clock } from 'lucide-react'
import Header from '../components/Header'
import Heatmap from '../components/Heatmap'
import Card from '../components/ui/Card'
import AuroraBackground from '../components/AuroraBackground'
import { container, item, tap, Counter } from '../lib/motion'
import { activity } from '../data/mockData'
import { formatDateTR, durationLabel } from '../lib/format'

// SABİT BUGÜN — bu ekran için (seanslar 27-31 Oca). Randevu ekranındaki 18 ile karıştırma.
const TODAY = new Date(2025, 0, 31)

const TR_MONTHS_SHORT = [
  'Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz',
  'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara',
]

const TR_MONTHS_FULL = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]

// Deterministik aktif gün üretimi — mock yalnız SAYI verir, gün-gün detay yok.
// Math.random YOK; zorunlu günler (sessions) kesin işaretlenir, kalan deterministik dağıtılır.
function getActiveDays(monthKey, daysInMonth, activeCount, mandatoryDays = []) {
  const set = new Set(mandatoryDays)
  // 1. geçiş: tek günler (1,3,5,...)
  for (let d = 1; d <= daysInMonth && set.size < activeCount; d += 2) {
    set.add(d)
  }
  // 2. geçiş: çift günler (2,4,6,...) — gerekirse tamamla
  for (let d = 2; d <= daysInMonth && set.size < activeCount; d += 2) {
    set.add(d)
  }
  return set
}

function getMonthMeta(monthKey) {
  const [year, month] = monthKey.split('-').map(Number)
  const daysInMonth = new Date(year, month, 0).getDate()
  const activeCount = activity.months[monthKey]?.activeDays ?? 0
  // Ocak: sessions günleri (27-31) zorunlu; diğer aylarda zorunlu gün yok.
  const mandatory = activity.sessions
    .filter((s) => s.date.startsWith(monthKey))
    .map((s) => Number(s.date.split('-')[2]))
  const activeDays = getActiveDays(monthKey, daysInMonth, activeCount, mandatory)
  return { year, month, activeDays }
}

function motivationText(monthKey, count) {
  const monthName = TR_MONTHS_FULL[Number(monthKey.split('-')[1]) - 1]
  if (count === 0) {
    return `${monthName} ayında hiç gelmediniz. Yeni bir başlangıç zamanı! 💪`
  }
  let suffix
  if (count >= 20) suffix = 'Mükemmel! 🏆'
  else if (count >= 10) suffix = 'Süper! 💪'
  else if (count >= 5) suffix = 'Devam et! 👍'
  else suffix = 'Daha fazlası için çalış! 🔥'
  return `${monthName} ayında ${count} kez antrenmana geldiniz. ${suffix}`
}

function ActivityPage() {
  const [selectedMonth, setSelectedMonth] = useState('2025-01')
  const [activeCell, setActiveCell] = useState(null)

  const months = Object.keys(activity.months)
  const { activeDays } = getMonthMeta(selectedMonth)
  const activeCount = activeDays.size

  const handleSelectMonth = (m) => {
    setSelectedMonth(m)
    setActiveCell(null)
  }

  const handleCellClick = (day) => {
    setActiveCell((prev) => (prev === day ? null : day))
  }

  const recentSessions = [...activity.sessions].reverse()
  const motivationBg = activeCount >= 10 ? 'bg-emerald-400/10' : 'bg-white/5'

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground />

      <Header showBack title="Aktifliğim" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 pb-4"
      >
        <div className="px-4 pt-4 space-y-4">
          {/* 3'lü özet kart (SABİT) */}
          <div className="grid grid-cols-3 gap-2">
            <motion.div variants={item}>
              <Card className="!p-3 text-center">
                <p className="text-2xl font-bold text-accent">
                  <Counter end={activity.thisMonthDays} />
                </p>
                <p className="text-xs text-white/60 mt-1">Bu Ay</p>
              </Card>
            </motion.div>
            <motion.div variants={item}>
              <Card className="!p-3 text-center">
                <p className="text-2xl font-bold text-accent">
                  <Counter end={activity.totalDays} />
                </p>
                <p className="text-xs text-white/60 mt-1">Toplam Gün</p>
              </Card>
            </motion.div>
            <motion.div variants={item}>
              <Card className="!p-3 text-center">
                <div className="flex items-center justify-center gap-1">
                  <Flame className="w-5 h-5 text-accent" />
                  <span className="text-2xl font-bold text-accent">
                    <Counter end={activity.currentStreak} />
                  </span>
                </div>
                <p className="text-xs text-white/60 mt-1">Günlük Seri</p>
              </Card>
            </motion.div>
          </div>

          {/* Ay seçici (yatay scroll pill) */}
          <motion.div variants={item} className="flex gap-2 overflow-x-auto">
            {months.map((m) => {
              const monthIdx = Number(m.split('-')[1]) - 1
              const active = m === selectedMonth
              return (
                <motion.button
                  key={m}
                  type="button"
                  onClick={() => handleSelectMonth(m)}
                  whileTap={tap}
                  className={`flex-shrink-0 min-h-[44px] px-4 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 ${
                    active
                      ? 'bg-accent text-white'
                      : 'bg-white/10 text-white/60 hover:bg-white/15'
                  }`}
                >
                  {TR_MONTHS_SHORT[monthIdx]}
                </motion.button>
              )
            })}
          </motion.div>

          {/* Heatmap */}
          <motion.div variants={item}>
            <Card>
              <Heatmap
                monthKey={selectedMonth}
                activeDays={activeDays}
                sessions={activity.sessions}
                today={TODAY}
                activeCell={activeCell}
                onCellClick={handleCellClick}
              />
            </Card>
          </motion.div>

          {/* Motivasyon metni */}
          <motion.div variants={item} className={`rounded-xl p-4 ${motivationBg}`}>
            <p className="text-sm font-medium text-white">
              {motivationText(selectedMonth, activeCount)}
            </p>
          </motion.div>

          {/* Son Antrenmanlar (SABİT) */}
          <div>
            <motion.h2 variants={item} className="text-base font-semibold text-white mb-2">
              Son Antrenmanlar
            </motion.h2>
            <div className="space-y-2">
              {recentSessions.map((s) => (
                <motion.div key={s.date} variants={item}>
                  <Card className="!p-3">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-accent" />
                      <span className="text-sm font-semibold text-white">
                        {formatDateTR(s.date, true)}
                      </span>
                    </div>
                    <p className="text-xs text-white/60 mb-1">
                      Giriş: {s.checkIn}&nbsp;&nbsp;&nbsp;Çıkış: {s.checkOut}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-medium text-emerald-400">
                        {durationLabel(s.durationMin)}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default ActivityPage
