import { formatDateTR, durationLabel } from '../lib/format'

const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
]

// Pazartesi-başlangıçlı hafta etiketleri (Pt-Pz) — Calendar.jsx ile aynı desen.
const WEEKDAYS = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz']

function pad(n) {
  return String(n).padStart(2, '0')
}

function Heatmap({ monthKey, activeDays, sessions, today, activeCell, onCellClick }) {
  const [year, month] = monthKey.split('-').map(Number)
  const monthIdx = month - 1

  const firstDay = new Date(year, monthIdx, 1)
  // Pazartesi-başlangıçlı ofset (JS: Pazar=0 → (getDay+6)%7).
  const offset = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate()

  const cells = []
  for (let i = 0; i < offset; i += 1) cells.push(null)
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d)

  const todayTime = today.getTime()

  return (
    <div>
      {/* Ay başlığı + aktif gün sayısı */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-base font-semibold text-textmain">
          {TR_MONTHS[monthIdx]} {year}
        </span>
        <span className="text-xs font-medium text-textsub">
          {activeDays.size} aktif gün
        </span>
      </div>

      {/* Hafta günleri */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1 text-center text-xs font-medium text-textsub">
            {w}
          </div>
        ))}
      </div>

      {/* Isı haritası */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, idx) => {
          if (d === null) {
            return <div key={`empty-${idx}`} className="w-8 h-8 aspect-square" />
          }

          const cellDate = new Date(year, monthIdx, d)
          const cellTime = cellDate.getTime()
          const dateStr = `${year}-${pad(month)}-${pad(d)}`
          const isActive = activeDays.has(d)
          const isToday = cellTime === todayTime
          const isFuture = cellTime > todayTime
          const isOpen = activeCell === d

          let bg
          if (isActive) {
            bg = 'bg-success'
          } else if (isFuture) {
            bg = 'bg-[#F5F5F5]'
          } else {
            bg = 'bg-[#E0E0E0]'
          }
          const border = isToday ? 'border border-accent' : ''

          // Üst iki satırda tooltip ALTTA, değilse ÜSTTE açılır.
          const row = Math.floor(idx / 7)
          const below = row <= 1

          const session = sessions.find((s) => s.date === dateStr)

          return (
            <div key={dateStr} className="relative flex items-center justify-center">
              <button
                type="button"
                onClick={() => onCellClick(d)}
                aria-label={formatDateTR(dateStr)}
                className={`w-8 h-8 aspect-square rounded cursor-pointer transition-transform duration-200 hover:scale-110 ${bg} ${border}`}
              />

              {isOpen && (
                <div
                  className={`absolute z-30 left-1/2 -translate-x-1/2 w-44 rounded-lg bg-primary text-white text-xs shadow-lg p-3 ${
                    below ? 'top-full mt-2' : 'bottom-full mb-2'
                  }`}
                >
                  {session ? (
                    <>
                      <p className="font-semibold mb-1">{formatDateTR(dateStr)}</p>
                      <p className="text-white/80">Giriş: {session.checkIn}</p>
                      <p className="text-white/80">Çıkış: {session.checkOut}</p>
                      <p className="text-success font-medium mt-1">
                        {durationLabel(session.durationMin)}
                      </p>
                    </>
                  ) : isActive ? (
                    <>
                      <p className="font-semibold mb-1">{formatDateTR(dateStr)}</p>
                      <p className="text-white/80">Antrenman yapıldı</p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold mb-1">{formatDateTR(dateStr)}</p>
                      <p className="text-white/80">Bu gün antrenman yapılmadı</p>
                    </>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Heatmap
