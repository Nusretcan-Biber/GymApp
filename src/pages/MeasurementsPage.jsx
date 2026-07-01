import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'
import {
  FileSpreadsheet,
  Calendar,
  Scale,
  User,
  ChevronRight,
  Ruler,
} from 'lucide-react'
import { container, item, tap, Counter } from '../lib/motion'
import { useUI } from '../context/UIContext'
import { measurements } from '../data/mockData'
import Header from '../components/Header'
import AuroraBackground from '../components/AuroraBackground'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'

function MeasurementsPage() {
  const navigate = useNavigate()
  const { toast } = useUI()

  // FAB portal hedefi: telefon çerçevesi (.relative 390px) — app-scroll'un parent'ı.
  const [fabTarget, setFabTarget] = useState(null)
  useEffect(() => {
    setFabTarget(document.getElementById('app-scroll')?.parentElement ?? null)
  }, [])

  const sorted = [...measurements].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  const goToAppointment = () => navigate('/measurements/appointment')

  const excelButton = (
    <button
      type="button"
      onClick={() => toast('Excel dosyası hazırlanıyor...')}
      aria-label="Excel olarak dışa aktar"
      className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full cursor-pointer transition-colors duration-200 hover:bg-white/10"
    >
      <FileSpreadsheet className="w-6 h-6" />
    </button>
  )

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground />

      <div className="relative z-10">
        <Header showBack title="Ölçümlerim" right={excelButton} />

        <div className="px-4 py-4">
          {/* Tarih aralığı — statik gösterim (iOS Safari native date picker'ı
              boş halde bozuk render ediyor; demo'da filtre dekoratif) */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-white/60 mb-1">
                Başlangıç
              </label>
              <div className="flex items-center gap-2 w-full h-11 min-h-[44px] rounded-lg border border-white/20 bg-white/10 px-3 text-sm text-white/80">
                <Calendar className="w-4 h-4 shrink-0 text-white/50" />
                <span>15.11.2024</span>
              </div>
            </div>
            <div>
              <label className="block text-xs text-white/60 mb-1">Bitiş</label>
              <div className="flex items-center gap-2 w-full h-11 min-h-[44px] rounded-lg border border-white/20 bg-white/10 px-3 text-sm text-white/80">
                <Calendar className="w-4 h-4 shrink-0 text-white/50" />
                <span>01.01.2025</span>
              </div>
            </div>
          </div>

          {/* 2 dal */}
          {measurements.length === 0 ? (
            <EmptyState
              icon={Ruler}
              title="Henüz ölçüm alınmamıştır."
              description="Eğitmeniniz ölçüm yaptığında burada görünecektir."
              action={
                <button
                  type="button"
                  onClick={goToAppointment}
                  className="h-11 min-h-[44px] px-5 rounded-full bg-accent text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity duration-200"
                >
                  Ölçüm Randevusu Al
                </button>
              }
            />
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="space-y-3"
            >
              {sorted.map((m) => {
                const weight = m.measurements.find(
                  (x) => x.key === 'Vücut Ağırlığı'
                )
                return (
                  <motion.div key={m.id} variants={item} whileTap={tap}>
                    <Card onClick={() => navigate(`/measurements/${m.id}`)}>
                      <div className="flex items-center gap-2 text-white">
                        <Calendar className="w-5 h-5 text-white/60" />
                        <h3 className="text-lg font-semibold min-w-0 truncate">{m.dateLabel}</h3>
                      </div>

                      <div className="mt-2 flex items-center gap-2">
                        <Scale className="w-6 h-6 text-accent" />
                        <h2 className="text-2xl font-semibold text-accent">
                          {weight ? (
                            <>
                              <Counter
                                end={weight.value}
                                decimals={
                                  Number.isInteger(weight.value) ? 0 : 1
                                }
                              />
                              {' kg'}
                            </>
                          ) : (
                            '—'
                          )}
                        </h2>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-white/60">
                          <User className="w-4 h-4" />
                          <span>{m.trainer}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {m.id === 'MSR-001' && (
                            <Badge tone="info">İlk Ölçüm</Badge>
                          )}
                          <ChevronRight className="w-5 h-5 text-white/60" />
                        </div>
                      </div>

                      {m.note && (
                        <p className="mt-2 text-sm italic text-white/60">
                          {m.note}
                        </p>
                      )}
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </div>
      </div>

      {/* FAB — telefon çerçevesine portal ile, fixed değil absolute */}
      {fabTarget &&
        createPortal(
          <button
            type="button"
            onClick={goToAppointment}
            className="absolute bottom-[calc(9rem+env(safe-area-inset-bottom))] right-4 z-40 bg-accent text-white rounded-full h-14 px-5 shadow-lg flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity duration-200"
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
