import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Share2,
  Calendar,
  User,
  FileText,
  Scale,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  Ruler,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useUI } from '../context/UIContext'
import { measurements } from '../data/mockData'
import { container, item, tap, Counter } from '../lib/motion'
import Header from '../components/Header'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
import AuroraBackground from '../components/AuroraBackground'
import BodySilhouette from '../components/BodySilhouette'

function ChangeIndicator({ change }) {
  if (change == null) return null
  if (change > 0) {
    return (
      <span className="flex items-center gap-1 text-accent font-semibold">
        <ArrowUp className="w-4 h-4" />+{change}
      </span>
    )
  }
  if (change < 0) {
    return (
      <span className="flex items-center gap-1 text-emerald-400 font-semibold">
        <ArrowDown className="w-4 h-4" />
        {change}
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-white/40 font-semibold">
      <ArrowRight className="w-4 h-4" />
    </span>
  )
}

function MeasurementDetailPage() {
  const { measurementId } = useParams()
  const navigate = useNavigate()
  const { toast } = useUI()

  const [view, setView] = useState('A')
  const [side, setSide] = useState('anterior')
  const [activePoint, setActivePoint] = useState(null)

  const m = measurements.find((x) => x.id === measurementId)

  if (!m) {
    return (
      <div className="relative min-h-full bg-base pb-28">
        <AuroraBackground className="opacity-40" />
        <div className="relative z-10">
          <Header showBack title="Ölçüm Detay" />
          <EmptyState
            icon={Ruler}
            title="Ölçüm bulunamadı."
            action={
              <button
                type="button"
                onClick={() => navigate('/measurements')}
                className="h-11 min-h-[44px] px-5 rounded-full bg-accent text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity duration-200"
              >
                Ölçümlerime Dön
              </button>
            }
          />
        </div>
      </div>
    )
  }

  const weight = m.measurements.find((x) => x.key === 'Vücut Ağırlığı')
  const title = m.dateLabel.split('—')[0].trim()
  const bodyMeasurements = m.measurements.filter((x) => x.bodyPart !== 'genel')

  const changeView = (next) => {
    setView(next)
    setActivePoint(null)
  }

  const handlePointClick = (bodyPart) => {
    setActivePoint((prev) => (prev === bodyPart ? null : bodyPart))
  }

  const shareButton = (
    <button
      type="button"
      onClick={() => toast('Paylaşım hazırlanıyor...')}
      aria-label="Paylaş"
      className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full cursor-pointer transition-colors duration-200 hover:bg-white/10"
    >
      <Share2 className="w-6 h-6" />
    </button>
  )

  return (
    <div className="relative min-h-full bg-base pb-28">
      <AuroraBackground className="opacity-40" />
      <div className="relative z-10">
        <Header showBack title={title} right={shareButton} />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="px-4 py-4 space-y-4"
        >
          {/* Üst bilgi kartı */}
          <motion.div variants={item} className="glass-strong p-4">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <Calendar className="w-4 h-4" />
              <span>{m.dateLabel}</span>
            </div>

            <div className="mt-2 flex items-center gap-2 text-sm text-white/70">
              <User className="w-4 h-4" />
              <span>Eğitmen: {m.trainer}</span>
            </div>

            {m.note && (
              <div className="mt-2 flex items-start gap-2 text-sm text-white/60">
                <FileText className="w-4 h-4 shrink-0 mt-0.5" />
                <span className="italic">{m.note}</span>
              </div>
            )}

            {weight && (
              <div className="mt-3 flex items-center gap-2">
                <Scale className="w-7 h-7 text-accent" />
                <span className="text-[1.75rem] font-bold text-accent">
                  <Counter
                    end={weight.value}
                    decimals={Number.isInteger(weight.value) ? 0 : 1}
                  />
                  {' kg'}
                </span>
              </div>
            )}

            {m.id === 'MSR-001' && (
              <div className="mt-3">
                <Badge tone="info">İlk Ölçüm</Badge>
              </div>
            )}
          </motion.div>

          {/* Görünüm toggle (K2) */}
          <motion.div variants={item} className="flex bg-white/10 rounded-full p-1">
            <motion.button
              type="button"
              whileTap={tap}
              onClick={() => changeView('A')}
              className={`flex-1 h-11 min-h-[44px] rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                view === 'A' ? 'bg-accent text-white' : 'text-white/60'
              }`}
            >
              Liste
            </motion.button>
            <motion.button
              type="button"
              whileTap={tap}
              onClick={() => changeView('B')}
              className={`flex-1 h-11 min-h-[44px] rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                view === 'B' ? 'bg-accent text-white' : 'text-white/60'
              }`}
            >
              Silüet
            </motion.button>
          </motion.div>

          {/* GÖRÜNÜM A — Key/Value liste */}
          {view === 'A' && (
            <motion.div variants={item}>
              <h2 className="mb-2 font-semibold text-white">Vücut Ölçümleri</h2>
              <div>
                {bodyMeasurements.map((x) => (
                  <div
                    key={x.key}
                    className="flex items-center justify-between py-3 border-b border-white/10"
                  >
                    <span className="flex-1 text-sm text-white/60">{x.key}</span>
                    <span className="flex-1 text-center">
                      <span className="text-lg font-semibold text-white">
                        {x.value}
                      </span>{' '}
                      <span className="text-sm text-white/60">{x.unit}</span>
                    </span>
                    <span className="flex-1 flex justify-end text-sm">
                      <ChangeIndicator change={x.change} />
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* GÖRÜNÜM B — Vücut silüeti */}
          {view === 'B' && (
            <motion.div variants={item}>
              {/* Ön / Arka toggle */}
              <div className="flex bg-white/10 rounded-full p-1 mb-2">
                <motion.button
                  type="button"
                  whileTap={tap}
                  onClick={() => {
                    setSide('anterior')
                    setActivePoint(null)
                  }}
                  className={`flex-1 h-11 min-h-[44px] rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                    side === 'anterior' ? 'bg-accent text-white' : 'text-white/60'
                  }`}
                >
                  Ön
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={tap}
                  onClick={() => {
                    setSide('posterior')
                    setActivePoint(null)
                  }}
                  className={`flex-1 h-11 min-h-[44px] rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                    side === 'posterior' ? 'bg-accent text-white' : 'text-white/60'
                  }`}
                >
                  Arka
                </motion.button>
              </div>

              <BodySilhouette
                measurements={bodyMeasurements}
                side={side}
                activePoint={activePoint}
                onPointClick={handlePointClick}
              />

              <p className="text-center text-xs text-white/60">
                Ölçüm alınan bölgeye dokunarak değeri görüntüleyin.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default MeasurementDetailPage
