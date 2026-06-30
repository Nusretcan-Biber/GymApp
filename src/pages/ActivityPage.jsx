import { useState } from 'react'
import { Flame, Calendar, Clock } from 'lucide-react'
import Header from '../components/Header'
import Heatmap from '../components/Heatmap'
import Card from '../components/ui/Card'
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
  const motivationBg = activeCount >= 10 ? 'bg-[#E8F8EE]' : 'bg-[#FEF9E7]'

  return (
    <div className="pb-4">
      <Header showBack title="Aktifliğim" variant="light" />

      <div className="px-4 pt-4 space-y-4">
        {/* 3'lü özet kart (SABİT) */}
        <div className="grid grid-cols-3 gap-2">
          <Card className="!p-3 text-center">
            <p className="text-2xl font-bold text-accent">{activity.thisMonthDays}</p>
            <p className="text-xs text-textsub mt-1">Bu Ay</p>
          </Card>
          <Card className="!p-3 text-center">
            <p className="text-2xl font-bold text-accent">{activity.totalDays}</p>
            <p className="text-xs text-textsub mt-1">Toplam Gün</p>
          </Card>
          <Card className="!p-3 text-center">
            <div className="flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 text-accent" />
              <span className="text-2xl font-bold text-accent">
                {activity.currentStreak}
              </span>
            </div>
            <p className="text-xs text-textsub mt-1">Günlük Seri</p>
          </Card>
        </div>

        {/* Ay seçici (yatay scroll pill) */}
        <div className="flex gap-2 overflow-x-auto">
          {months.map((m) => {
            const monthIdx = Number(m.split('-')[1]) - 1
            const active = m === selectedMonth
            return (
              <button
                key={m}
                type="button"
                onClick={() => handleSelectMonth(m)}
                className={`flex-shrink-0 min-h-[44px] px-4 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 ${
                  active
                    ? 'bg-accent text-white'
                    : 'bg-surface text-textsub hover:bg-surface/70'
                }`}
              >
                {TR_MONTHS_SHORT[monthIdx]}
              </button>
            )
          })}
        </div>

        {/* Heatmap */}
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

        {/* Motivasyon metni */}
        <div className={`rounded-xl p-4 ${motivationBg}`}>
          <p className="text-sm font-medium text-textmain">
            {motivationText(selectedMonth, activeCount)}
          </p>
        </div>

        {/* Son Antrenmanlar (SABİT) */}
        <div>
          <h2 className="text-base font-semibold text-textmain mb-2">
            Son Antrenmanlar
          </h2>
          <div className="space-y-2">
            {recentSessions.map((s) => (
              <Card key={s.date} className="!p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-textmain">
                    {formatDateTR(s.date, true)}
                  </span>
                </div>
                <p className="text-xs text-textsub mb-1">
                  Giriş: {s.checkIn}&nbsp;&nbsp;&nbsp;Çıkış: {s.checkOut}
                </p>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-success" />
                  <span className="text-xs font-medium text-success">
                    {durationLabel(s.durationMin)}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ActivityPage
