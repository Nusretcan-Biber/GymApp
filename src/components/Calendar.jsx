import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { tap } from '../lib/motion'

const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]

// Pazartesi-başlangıçlı hafta etiketleri (Pt-Pz).
const WEEKDAYS = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']

// SABİT BUGÜN — demo referansı (gerçek Date.now KULLANILMAZ).
const TODAY = new Date(2025, 0, 18)

function pad(n) {
  return String(n).padStart(2, '0')
}

function toDateStr(year, month, day) {
  return `${year}-${pad(month + 1)}-${pad(day)}`
}

function Calendar({ selectedDate, onSelect }) {
  // Default ay: Ocak 2025.
  const [view, setView] = useState({ year: 2025, month: 0 })

  const firstDay = new Date(view.year, view.month, 1)
  // Pazartesi-başlangıçlı ofset (JS: Pazar=0 → (getDay+6)%7).
  const offset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < offset; i += 1) cells.push(null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d)

  const prevMonth = () =>
    setView((v) =>
      v.month === 0
        ? { year: v.year - 1, month: 11 }
        : { year: v.year, month: v.month - 1 }
    )

  const nextMonth = () =>
    setView((v) =>
      v.month === 11
        ? { year: v.year + 1, month: 0 }
        : { year: v.year, month: v.month + 1 }
    )

  return (
    <div>
      {/* Ay başlığı: < Ocak 2025 > */}
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={prevMonth}
          aria-label="Önceki ay"
          className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-white/70 cursor-pointer transition-colors duration-200 hover:bg-white/10"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="text-base font-semibold text-white">
          {TR_MONTHS[view.month]} {view.year}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          aria-label="Sonraki ay"
          className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-white/70 cursor-pointer transition-colors duration-200 hover:bg-white/10"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Hafta günleri */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1 text-center text-xs font-medium text-white/50">
            {w}
          </div>
        ))}
      </div>

      {/* Günler */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, idx) => {
          if (d === null) {
            // Ay başındaki boş hücreler.
            return <div key={`empty-${idx}`} className="h-11 min-h-[44px]" />
          }

          const cellDate = new Date(view.year, view.month, d)
          const dateStr = toDateStr(view.year, view.month, d)
          const isPast = cellDate.getTime() < TODAY.getTime()
          const isToday = cellDate.getTime() === TODAY.getTime()
          const isSelected = selectedDate === dateStr

          let cls
          if (isPast) {
            cls = 'text-white/30 cursor-not-allowed'
          } else if (isSelected) {
            cls = 'bg-accent text-white cursor-pointer'
          } else if (isToday) {
            cls =
              'bg-white/10 text-white border border-accent cursor-pointer hover:bg-white/15'
          } else {
            cls = 'bg-white/10 text-white cursor-pointer hover:bg-white/15'
          }

          return (
            <motion.button
              key={dateStr}
              type="button"
              disabled={isPast}
              onClick={() => {
                if (!isPast) onSelect(dateStr)
              }}
              whileTap={tap}
              className={`h-11 min-h-[44px] flex items-center justify-center rounded-lg text-sm font-medium transition-colors duration-200 ${cls}`}
            >
              {d}
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

export default Calendar
