import { useState } from 'react'
import {
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useUI } from '../context/UIContext'
import { appointments, busySlots } from '../data/mockData'
import { formatDateTR } from '../lib/format'
import { container, item, tap } from '../lib/motion'
import Header from '../components/Header'
import Calendar from '../components/Calendar'
import AuroraBackground from '../components/AuroraBackground'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Dialog from '../components/ui/Dialog'

// Saat slotları: 09:00–23:30 arası yarım saatlik (30 slot) — programatik üretim.
function buildTimeSlots() {
  const slots = []
  for (let mins = 9 * 60; mins <= 23 * 60 + 30; mins += 30) {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    slots.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`)
  }
  return slots
}

const TIME_SLOTS = buildTimeSlots()

// Randevu durum rozetleri (statusLabel/emoji render edilmez).
const STATUS_MAP = {
  ONAYLANDI: { icon: CheckCircle, label: 'Onaylandı', tone: 'success' },
  BEKLIYOR: { icon: Clock, label: 'Onay Bekleniyor', tone: 'warning' },
  IPTAL: { icon: XCircle, label: 'İptal Edildi', tone: 'danger' },
}

function AppointmentPage() {
  const { toast } = useUI()

  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [appointmentList, setAppointmentList] = useState(() => [...appointments])
  const [confirmOpen, setConfirmOpen] = useState(false)

  const canSubmit = !!selectedDate && !!selectedSlot
  const dateTR = selectedDate ? formatDateTR(selectedDate) : ''

  const handleConfirm = () => {
    const newAppointment = {
      id: `APT-${Date.now()}`,
      date: selectedDate,
      time: selectedSlot,
      status: 'BEKLIYOR',
    }
    setAppointmentList((prev) => [newAppointment, ...prev])
    setConfirmOpen(false)
    toast('Randevunuz oluşturuldu. Eğitmen onayı bekleniyor.')
    setSelectedDate(null)
    setSelectedSlot(null)
  }

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground className="opacity-50" />
      <Header showBack title="Ölçüm Randevusu Al" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 px-4 py-4 pb-28 space-y-6"
      >
        {/* Takvim */}
        <motion.section variants={item}>
          <Card>
            <Calendar selectedDate={selectedDate} onSelect={setSelectedDate} />
          </Card>
        </motion.section>

        {/* Saat slotları */}
        <motion.section variants={item} className={selectedDate ? '' : 'opacity-50'}>
          <h2 className="mb-3 text-base font-semibold text-white">
            {selectedDate
              ? `Saat Seçin (${formatDateTR(selectedDate, false, false)})`
              : 'Saat Seçin'}
          </h2>
          <div className="grid grid-cols-4 gap-1">
            {TIME_SLOTS.map((slot) => {
              const isBusy = busySlots.includes(slot)
              const isSelected = selectedSlot === slot

              let cls
              if (isBusy) {
                cls =
                  'bg-white/5 text-white/30 line-through cursor-not-allowed'
              } else if (isSelected) {
                cls = 'bg-accent text-white cursor-pointer'
              } else {
                cls =
                  'bg-white/10 text-white border border-white/15 cursor-pointer hover:bg-white/15'
              }

              return (
                <motion.button
                  key={slot}
                  type="button"
                  disabled={isBusy || !selectedDate}
                  onClick={
                    isBusy ? undefined : () => setSelectedSlot(slot)
                  }
                  whileTap={tap}
                  className={`min-h-[44px] flex items-center justify-center rounded-lg text-sm font-medium transition-colors duration-200 ${cls}`}
                >
                  {slot}
                </motion.button>
              )
            })}
          </div>
        </motion.section>

        {/* Randevularım */}
        <motion.section variants={item}>
          <h2 className="mb-3 text-base font-semibold text-white">
            Randevularım
          </h2>
          <div className="space-y-3">
            {appointmentList.map((apt) => {
              const status = STATUS_MAP[apt.status] || STATUS_MAP.BEKLIYOR
              const StatusIcon = status.icon
              return (
                <Card key={apt.id}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-white">
                      <CalendarIcon className="w-5 h-5 text-white/60" />
                      <span className="text-sm font-medium">
                        {formatDateTR(apt.date)} — {apt.time}
                      </span>
                    </div>
                    <Badge tone={status.tone}>
                      <StatusIcon className="w-3.5 h-3.5 mr-1" />
                      {status.label}
                    </Badge>
                  </div>
                </Card>
              )
            })}
          </div>
        </motion.section>

        {/* CTA */}
        <Button full disabled={!canSubmit} onClick={() => setConfirmOpen(true)}>
          Randevu Oluştur
        </Button>
      </motion.div>

      {/* Onay dialogu (Dialog body string-only) */}
      <Dialog
        open={confirmOpen}
        title="Randevunuzu Onaylayın"
        body={
          <>
            <span className="block">Tarih: {dateTR}</span>
            <span className="block">Saat: {selectedSlot ?? ''}</span>
          </>
        }
        cancelText="İptal"
        confirmText="Oluştur"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
      />
    </div>
  )
}

export default AppointmentPage
