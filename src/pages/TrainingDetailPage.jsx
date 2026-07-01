import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, Flame, Clock, Dumbbell } from 'lucide-react'
import { programs } from '../data/mockData'
import { container, item, tap } from '../lib/motion'
import AuroraBackground from '../components/AuroraBackground'
import Header from '../components/Header'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import BottomSheet from '../components/ui/BottomSheet'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'

// Efor rozeti renkleri — AURORA koyu zemin için Tailwind literal sınıf çiftleri (JIT).
const EFFORT_COLORS = {
  Hafif: 'bg-sky-400/15 text-sky-300',
  Orta: 'bg-amber-400/15 text-amber-300',
  Ağır: 'bg-orange-400/15 text-orange-300',
  'Çok Ağır': 'bg-red-400/15 text-red-300',
}

// Set × Tekrar formatı (birime göre)
function formatSetRep(ex) {
  if (ex.unit === 'saniye') return `${ex.sets} Set × ${ex.reps} Saniye`
  if (ex.unit === 'dakika') return `${ex.sets} × ${ex.reps} Dakika`
  return `${ex.sets} Set × ${ex.reps} Tekrar`
}

function TrainingDetailPage() {
  const { programId } = useParams()
  const program = programs.find((p) => p.id === programId)

  const [selectedDay, setSelectedDay] = useState(1)
  const [activeExercise, setActiveExercise] = useState(null)

  // Erken boş durum: program yok veya günleri yok
  if (!program || !program.days || program.days.length === 0) {
    return (
      <div className="relative min-h-full bg-base overflow-hidden pb-28">
        <AuroraBackground className="opacity-50" />
        <div className="relative z-10">
          <Header showBack title={program?.name || 'Program'} />
          <div className="px-4 py-4">
            <EmptyState
              icon={Dumbbell}
              title="Bu programda henüz içerik yok"
              description="Bu gün için henüz hareket eklenmemiş."
            />
          </div>
        </div>
      </div>
    )
  }

  const day =
    program.days.find((d) => d.dayNo === selectedDay) || program.days[0]
  const isActive = program.status === 'AKTİF'

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground className="opacity-50" />

      <div className="relative z-10">
        <Header showBack title={program.name} />

        <div className="px-4 py-4">
          {/* Özet banner — cam-koyu */}
          <div className="glass-strong rounded-2xl p-4">
            <div className="flex items-start justify-between gap-2">
              <h2 className="min-w-0 text-[1.375rem] font-semibold text-white">
                {program.name}
              </h2>
              <Badge tone={isActive ? 'success' : 'muted'}>
                {program.status}
              </Badge>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-3 text-white/70 text-xs">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {`${program.totalDays} Gün`}
              </span>
              <span className="flex items-center gap-1">
                <Flame className="w-4 h-4" />
                {program.intensity}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {`~${program.avgDurationMin} dk`}
              </span>
            </div>
          </div>

          <motion.div variants={container} initial="hidden" animate="show">
            {/* Gün sekmeleri */}
            <div className="mt-4 flex gap-2 overflow-x-auto">
              {program.days.map((d) => {
                const active = d.dayNo === selectedDay
                return (
                  <motion.button
                    key={d.dayNo}
                    type="button"
                    whileTap={tap}
                    onClick={() => setSelectedDay(d.dayNo)}
                    className={`h-11 min-h-[44px] rounded-full px-4 whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                      active
                        ? 'bg-accent text-white'
                        : 'bg-white/10 text-white/60 hover:bg-white/15'
                    }`}
                  >
                    {`Gün ${d.dayNo}`}
                  </motion.button>
                )
              })}
            </div>

            {/* Gün etiketi */}
            <div className="mt-4 flex items-center gap-2 text-lg font-semibold text-accent">
              <Dumbbell className="w-5 h-5" />
              <span>{day.label}</span>
            </div>

            {/* Hareket kartları */}
            <div className="mt-3 space-y-2">
              {day.exercises.length === 0 ? (
                <p className="text-sm text-white/60">
                  Bu gün için henüz hareket eklenmemiş.
                </p>
              ) : (
                day.exercises.map((ex) => (
                  <motion.div key={ex.id} variants={item} whileTap={tap}>
                    <Card onClick={() => setActiveExercise(ex)}>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white font-semibold shrink-0">
                          {ex.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-white truncate">
                            {ex.name}
                          </h3>
                          <p className="text-sm text-white/60">
                            {formatSetRep(ex)}
                          </p>
                        </div>
                        <span
                          className={`rounded-full text-xs font-bold px-2.5 py-0.5 shrink-0 ${
                            EFFORT_COLORS[ex.effort] || EFFORT_COLORS.Orta
                          }`}
                        >
                          {ex.effort}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hareket Detay Bottom Sheet (K3) */}
      <BottomSheet
        open={!!activeExercise}
        title={activeExercise?.name}
        onClose={() => setActiveExercise(null)}
      >
        {activeExercise && (
          <div className="space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Set</span>
                <span className="font-semibold text-white">
                  {activeExercise.sets}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Tekrar</span>
                <span className="font-semibold text-white">
                  {activeExercise.reps}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Efor</span>
                <span className="font-semibold text-white">
                  {activeExercise.effort}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Kategori</span>
                <span className="font-semibold text-white">{day.label}</span>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">
                Nasıl Yapılır
              </h3>
              <p className="mt-1 text-sm text-white/60 leading-relaxed">
                Hareketi kontrollü bir tempoda uygulayın. Doğru duruşu koruyun,
                nefesinizi düzenli tutun ve hedef kası izole ederek belirtilen
                set ve tekrar sayısını tamamlayın. Sakatlanmamak için ağırlığı
                kademeli olarak artırın.
              </p>
            </div>

            <Button full onClick={() => setActiveExercise(null)}>
              Tamam
            </Button>
          </div>
        )}
      </BottomSheet>
    </div>
  )
}

export default TrainingDetailPage
