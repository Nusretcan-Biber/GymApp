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
import { useUI } from '../context/UIContext'
import { measurements } from '../data/mockData'
import Header from '../components/Header'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import EmptyState from '../components/ui/EmptyState'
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
      <span className="flex items-center gap-1 text-success font-semibold">
        <ArrowDown className="w-4 h-4" />
        {change}
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-disabled font-semibold">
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
      <div className="min-h-full">
        <Header showBack variant="light" title="Ölçüm Detay" />
        <EmptyState
          icon={Ruler}
          title="Ölçüm bulunamadı."
          action={
            <button
              type="button"
              onClick={() => navigate('/measurements')}
              className="h-11 px-5 rounded-full bg-accent text-white font-semibold cursor-pointer hover:opacity-90 transition-opacity duration-200"
            >
              Ölçümlerime Dön
            </button>
          }
        />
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
      className="flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200 hover:bg-surface"
    >
      <Share2 className="w-6 h-6" />
    </button>
  )

  return (
    <div className="min-h-full">
      <Header showBack variant="light" title={title} right={shareButton} />

      <div className="px-4 py-4 space-y-4">
        {/* Üst bilgi kartı */}
        <Card className="bg-primary text-white">
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Calendar className="w-4 h-4" />
            <span>{m.dateLabel}</span>
          </div>

          <div className="mt-2 flex items-center gap-2 text-sm text-white/90">
            <User className="w-4 h-4" />
            <span>Eğitmen: {m.trainer}</span>
          </div>

          {m.note && (
            <div className="mt-2 flex items-start gap-2 text-sm text-white/70">
              <FileText className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="italic">{m.note}</span>
            </div>
          )}

          {weight && (
            <div className="mt-3 flex items-center gap-2">
              <Scale className="w-7 h-7 text-accent" />
              <span className="text-[28px] font-bold text-accent">
                {weight.value} kg
              </span>
            </div>
          )}

          {m.id === 'MSR-001' && (
            <div className="mt-3">
              <Badge tone="info">İlk Ölçüm</Badge>
            </div>
          )}
        </Card>

        {/* Görünüm toggle (K2) */}
        <div className="flex bg-surface rounded-full p-1">
          <button
            type="button"
            onClick={() => changeView('A')}
            className={`flex-1 h-11 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
              view === 'A' ? 'bg-accent text-white' : 'text-textsub'
            }`}
          >
            Liste
          </button>
          <button
            type="button"
            onClick={() => changeView('B')}
            className={`flex-1 h-11 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
              view === 'B' ? 'bg-accent text-white' : 'text-textsub'
            }`}
          >
            Silüet
          </button>
        </div>

        {/* GÖRÜNÜM A — Key/Value liste */}
        {view === 'A' && (
          <div>
            <h2 className="mb-2 font-semibold text-textmain">Vücut Ölçümleri</h2>
            <div>
              {bodyMeasurements.map((x) => (
                <div
                  key={x.key}
                  className="flex items-center justify-between py-3 border-b border-surface"
                >
                  <span className="flex-1 text-sm text-textsub">{x.key}</span>
                  <span className="flex-1 text-center">
                    <span className="text-lg font-semibold text-textmain">
                      {x.value}
                    </span>{' '}
                    <span className="text-sm text-textsub">{x.unit}</span>
                  </span>
                  <span className="flex-1 flex justify-end text-sm">
                    <ChangeIndicator change={x.change} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GÖRÜNÜM B — Vücut silüeti */}
        {view === 'B' && (
          <div>
            {/* Ön / Arka toggle */}
            <div className="flex bg-surface rounded-full p-1 mb-2">
              <button
                type="button"
                onClick={() => {
                  setSide('anterior')
                  setActivePoint(null)
                }}
                className={`flex-1 h-11 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                  side === 'anterior' ? 'bg-accent text-white' : 'text-textsub'
                }`}
              >
                Ön
              </button>
              <button
                type="button"
                onClick={() => {
                  setSide('posterior')
                  setActivePoint(null)
                }}
                className={`flex-1 h-11 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                  side === 'posterior' ? 'bg-accent text-white' : 'text-textsub'
                }`}
              >
                Arka
              </button>
            </div>

            <BodySilhouette
              measurements={bodyMeasurements}
              side={side}
              activePoint={activePoint}
              onPointClick={handlePointClick}
            />

            <p className="text-center text-xs text-textsub">
              Ölçüm alınan bölgeye dokunarak değeri görüntüleyin.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MeasurementDetailPage
