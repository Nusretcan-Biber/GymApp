import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SlidersHorizontal, Calendar, Flame, Clock, Dumbbell } from 'lucide-react'
import { container, item, tap } from '../lib/motion'
import AuroraBackground from '../components/AuroraBackground'
import { programs } from '../data/mockData'
import Header from '../components/Header'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import ProgressBar from '../components/ui/ProgressBar'
import EmptyState from '../components/ui/EmptyState'

// İlerleme yazısı: tamamlandı / başlanmadı / gün X/Y
function progressText(p) {
  if (p.completedDays === p.totalDays) return 'Tamamlandı'
  if (p.completedDays === 0) return 'Başlanmadı'
  return `Gün ${p.completedDays}/${p.totalDays}`
}

// Yoğunluk rengi (Flame ikonu) — AURORA parlak tonlar
function intensityColor(intensity) {
  if (intensity === 'Düşük') return '#38BDF8'
  if (intensity === 'Yüksek') return '#F87171'
  return '#FBBF24' // Orta
}

function TrainingListPage() {
  const navigate = useNavigate()

  // Aktif program (status === 'AKTİF') en üstte
  const sorted = [...programs].sort((a, b) => {
    const aActive = a.status === 'AKTİF' ? 0 : 1
    const bActive = b.status === 'AKTİF' ? 0 : 1
    return aActive - bActive
  })

  const filterButton = (
    <button
      type="button"
      aria-label="Filtrele"
      onClick={() => {}}
      className="flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200 hover:bg-white/10"
    >
      <SlidersHorizontal className="w-6 h-6" />
    </button>
  )

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground />

      <div className="relative z-10">
        <Header showBack title="Antrenman Programlarım" right={filterButton} />

        <div className="px-4 py-4">
          {programs.length === 0 ? (
            <EmptyState
              icon={Dumbbell}
              title="Henüz antrenman programınız bulunmamaktadır."
              description="Eğitmeniniz program tanımladığında burada görünecektir."
            />
          ) : (
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="space-y-3"
            >
              {sorted.map((p) => {
                const active = p.status === 'AKTİF'

                return (
                  <motion.div key={p.id} variants={item} whileTap={tap}>
                    <Card
                      onClick={() => navigate(`/training/${p.id}`)}
                      className={active ? 'border-l-4 border-l-accent' : 'opacity-80'}
                    >
                      {/* Üst satır: ad + durum rozeti */}
                      <div className="flex justify-between items-start gap-2">
                        <h2 className="text-xl font-semibold text-white">{p.name}</h2>
                        <Badge tone={active ? 'success' : 'muted'}>
                          {active ? 'AKTİF' : 'PASİF'}
                        </Badge>
                      </div>

                      {/* Bilgi satırı */}
                      <div className="mt-2 flex gap-3 text-white/60 text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {`${p.totalDays} Gün`}
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="w-4 h-4" style={{ color: intensityColor(p.intensity) }} />
                          {p.intensity}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {`~${p.avgDurationMin} dk`}
                        </span>
                      </div>

                      {/* İlerleme */}
                      <div className="mt-3 flex items-center gap-3">
                        <ProgressBar percent={p.progressPercent} className="flex-1" />
                        <span className="text-xs text-white/60 whitespace-nowrap">
                          {progressText(p)}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrainingListPage
