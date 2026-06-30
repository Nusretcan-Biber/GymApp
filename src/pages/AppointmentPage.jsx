import { useState } from 'react'
import {
  Calendar as CalendarIcon,
  CheckCircle,
  Clock,
  XCircle,
} from 'lucide-react'
import { useUI } from '../context/UIContext'
import { appointments, busySlots } from '../data/mockData'
import { formatDateTR } from '../lib/format'
import Header from '../components/Header'
import Calendar from '../components/Calendar'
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
    <div className="min-h-full">
      <Header showBack title="Ölçüm Randevusu Al" variant="light" />

      <div className="px-4 py-4 pb-28 space-y-6">
        {/* Takvim */}
        <section>
          <Card>
            <Calendar selectedDate={selectedDate} onSelect={setSelectedDate} />
          </Card>
        </section>

        {/* Saat slotları */}
        <section className={selectedDate ? '' : 'opacity-50'}>
          <h2 className="mb-3 text-base font-semibold text-textmain">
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
                  'bg-surface text-disabled line-through cursor-not-allowed'
              } else if (isSelected) {
                cls = 'bg-accent text-white cursor-pointer'
              } else {
                cls =
                  'bg-white text-textmain border border-disabled cursor-pointer hover:bg-surface'
              }

              return (
                <button
                  key={slot}
                  type="button"
                  disabled={isBusy || !selectedDate}
                  onClick={
                    isBusy ? undefined : () => setSelectedSlot(slot)
                  }
                  className={`min-h-[44px] flex items-center justify-center rounded-lg text-sm font-medium transition-colors duration-200 ${cls}`}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </section>

        {/* Randevularım */}
        <section>
          <h2 className="mb-3 text-base font-semibold text-textmain">
            Randevularım
          </h2>
          <div className="space-y-3">
            {appointmentList.map((apt) => {
              const status = STATUS_MAP[apt.status] || STATUS_MAP.BEKLIYOR
              const StatusIcon = status.icon
              return (
                <Card key={apt.id}>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-textmain">
                      <CalendarIcon className="w-5 h-5 text-textsub" />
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
        </section>

        {/* CTA */}
        <Button full disabled={!canSubmit} onClick={() => setConfirmOpen(true)}>
          Randevu Oluştur
        </Button>
      </div>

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
