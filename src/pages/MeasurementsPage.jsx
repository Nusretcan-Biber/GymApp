import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPortal } from 'react-dom'
import {
  FileSpreadsheet,
  Search,
  Calendar,
  Scale,
  User,
  ChevronRight,
  Ruler,
} from 'lucide-react'
import { useUI } from '../context/UIContext'
import { measurements } from '../data/mockData'
import Header from '../components/Header'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'

function MeasurementsPage() {
  const navigate = useNavigate()
  const { toast } = useUI()

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  // FAB portal hedefi: telefon çerçevesi (.relative 390px) — app-scroll'un parent'ı.
  const [fabTarget, setFabTarget] = useState(null)
  useEffect(() => {
    setFabTarget(document.getElementById('app-scroll')?.parentElement ?? null)
  }, [])

  const filterActive = Boolean(startDate || endDate)

  const sorted = [...measurements].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )
  const visibleMeasurements = sorted.filter(
    (m) =>
      (!startDate || m.date >= startDate) && (!endDate || m.date <= endDate)
  )

  const clearFilter = () => {
    setStartDate('')
    setEndDate('')
  }

  const goToAppointment = () => navigate('/measurements/appointment')

  const excelButton = (
    <button
      type="button"
      onClick={() => toast('Excel dosyası hazırlanıyor...')}
      aria-label="Excel olarak dışa aktar"
      className="flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200 hover:bg-surface"
    >
      <FileSpreadsheet className="w-6 h-6" />
    </button>
  )

  return (
    <div className="min-h-full">
      <Header
        showBack
        title="Ölçümlerim"
        variant="light"
        right={excelButton}
      />

      <div className="px-4 py-4">
        {/* Tarih filtresi */}
        <div className="flex items-end gap-2 mb-4">
          <div className="flex-1">
            <label className="block text-xs text-textsub mb-1">Başlangıç</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              aria-label="Başlangıç tarihi"
              className="w-full h-11 rounded-lg border border-gray-200 bg-white px-3 text-sm text-textmain cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs text-textsub mb-1">Bitiş</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              aria-label="Bitiş tarihi"
              className="w-full h-11 rounded-lg border border-gray-200 bg-white px-3 text-sm text-textmain cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>
          <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-surface text-textsub">
            <Search className="w-5 h-5" />
          </div>
        </div>

        {filterActive && (
          <button
            type="button"
            onClick={clearFilter}
            className="mb-4 text-sm font-semibold text-accent cursor-pointer hover:underline"
          >
            Filtreyi Temizle
          </button>
        )}

        {/* 3 dal */}
        {measurements.length === 0 ? (
          <EmptyState
            icon={Ruler}
            title="Henüz ölçüm alınmamıştır."
            description="Eğitmeniniz ölçüm yaptığında burada görünecektir."
            action={
              <button
                type="button"
                onClick={goToAppointment}
                className="h-11 px-5 rounded-full bg-accent text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity duration-200"
              >
                Ölçüm Randevusu Al
              </button>
            }
          />
        ) : filterActive && visibleMeasurements.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center px-6 py-10">
            <p className="text-sm text-textsub">
              Bu tarih aralığında ölçüm bulunamadı.
            </p>
            <button
              type="button"
              onClick={clearFilter}
              className="mt-5 h-11 px-5 rounded-full bg-accent text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity duration-200"
            >
              Filtreyi Temizle
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleMeasurements.map((m) => {
              const weight = m.measurements.find(
                (x) => x.key === 'Vücut Ağırlığı'
              )
              return (
                <Card
                  key={m.id}
                  onClick={() => navigate(`/measurements/${m.id}`)}
                >
                  <div className="flex items-center gap-2 text-textmain">
                    <Calendar className="w-5 h-5 text-textsub" />
                    <h3 className="text-lg font-semibold">{m.dateLabel}</h3>
                  </div>

                  <div className="mt-2 flex items-center gap-2">
                    <Scale className="w-6 h-6 text-accent" />
                    <h2 className="text-2xl font-semibold text-accent">
                      {weight ? `${weight.value} kg` : '—'}
                    </h2>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-textsub">
                      <User className="w-4 h-4" />
                      <span>{m.trainer}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {m.id === 'MSR-001' && (
                        <Badge tone="info">İlk Ölçüm</Badge>
                      )}
                      <ChevronRight className="w-5 h-5 text-textsub" />
                    </div>
                  </div>

                  {m.note && (
                    <p className="mt-2 text-sm italic text-textsub">{m.note}</p>
                  )}
                </Card>
              )
            })}
          </div>
        )}
      </div>

      {/* FAB — telefon çerçevesine portal ile, fixed değil absolute */}
      {fabTarget &&
        createPortal(
          <button
            type="button"
            onClick={goToAppointment}
            className="absolute bottom-20 right-4 z-40 bg-accent text-white rounded-full h-14 px-5 shadow-lg flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity duration-200"
          >
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">Randevu Al</span>
          </button>,
          fabTarget
        )}
    </div>
  )
}

export default MeasurementsPage
