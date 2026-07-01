// Görünüm B — react-body-highlighter ile gerçekçi anatomik vücut modeli.
// Ölçülen bölgeler ilgili kas grubu highlight edilerek gösterilir; dokununca değer chip'i açılır.
import Model from 'react-body-highlighter'

// Ölçüm bölgesi (bodyPart) → react-body-highlighter kas slug'ı.
const MUSCLE_MAP = {
  kol: 'biceps',
  gogus: 'chest',
  bel: 'abs',
  karin: 'obliques',
  kalca: 'gluteal',
  bacak: 'quadriceps',
  baldir: 'calves',
}

// Ters harita: kas slug'ı → ölçüm bölgesi (onClick için).
const MUSCLE_TO_PART = Object.fromEntries(
  Object.entries(MUSCLE_MAP).map(([part, muscle]) => [muscle, part]),
)

function BodySilhouette({
  measurements = [],
  side = 'anterior',
  activePoint = null,
  onPointClick,
}) {
  // Ölçülen ve kas eşlemesi olan bölgeler → Model data'sı.
  const data = measurements
    .filter((m) => MUSCLE_MAP[m.bodyPart])
    .map((m) => ({
      name: m.key,
      muscles: [MUSCLE_MAP[m.bodyPart]],
      frequency: m.bodyPart === activePoint ? 2 : 1,
    }))

  const active = measurements.find((m) => m.bodyPart === activePoint) || null

  const handleClick = ({ muscle }) => {
    const bodyPart = MUSCLE_TO_PART[muscle]
    if (!bodyPart) return
    // Sadece bu ölçümde mevcut olan bölgeler tıklanabilir.
    if (measurements.some((m) => m.bodyPart === bodyPart)) {
      onPointClick && onPointClick(bodyPart)
    }
  }

  return (
    <div className="relative flex flex-col items-center">
      {/* Değer chip'i — modelin üstünde, ortalı */}
      <div className="mb-2 flex min-h-[44px] items-center justify-center">
        {active ? (
          <div className="rounded-lg bg-white px-4 py-2 shadow-lg">
            <span className="text-sm font-semibold text-accent">
              {active.key}: {active.value} {active.unit}
            </span>
          </div>
        ) : (
          <div className="rounded-lg bg-surface px-4 py-2">
            <span className="text-sm text-textsub">Bir bölgeye dokunun</span>
          </div>
        )}
      </div>

      <Model
        data={data}
        type={side}
        onClick={handleClick}
        highlightedColors={['#E94560', '#C0392B']}
        bodyColor="#D0D0D0"
        style={{ width: '58%', maxWidth: '260px', cursor: 'pointer' }}
      />
    </div>
  )
}

export default BodySilhouette
