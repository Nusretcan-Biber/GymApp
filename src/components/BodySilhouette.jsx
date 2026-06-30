// Görünüm B — basit SVG insan silüeti. Ölçülen bölgeler accent nokta ile işaretlenir.
// Bölge → koordinat eşlemesi (viewBox 0 0 200 440), Doc 09 tablosu temel alındı.
const BODY_POINTS = {
  kol: { x: 58, y: 150 },
  gogus: { x: 100, y: 135 },
  karin: { x: 100, y: 185 },
  bel: { x: 100, y: 210 },
  kalca: { x: 100, y: 245 },
  bacak: { x: 82, y: 310 },
  baldir: { x: 82, y: 390 },
}

// Erkek silüeti: geniş omuz, dar bel.
const MALE_BODY =
  'M78,62 L64,74 L58,150 L68,152 L76,92 L82,160 L78,250 L76,430 ' +
  'L90,430 L96,260 L100,250 L104,260 L110,430 L124,430 L122,250 ' +
  'L118,160 L124,92 L132,152 L142,150 L136,74 L122,62 Z'

// Kadın silüeti: dar omuz, dar bel, geniş kalça (minör fark).
const FEMALE_BODY =
  'M82,62 L70,74 L62,150 L70,152 L78,92 L80,158 L74,250 L78,430 ' +
  'L90,430 L96,262 L100,252 L104,262 L110,430 L122,430 L126,250 ' +
  'L120,158 L122,92 L130,152 L138,150 L130,74 L118,62 Z'

function BodySilhouette({ points = [], gender = 'erkek', activePoint = null, onPointClick }) {
  const isFemale = gender === 'kadın'
  const bodyPath = isFemale ? FEMALE_BODY : MALE_BODY

  const active = points.find((p) => p.bodyPart === activePoint) || null
  const activeCoord = active ? BODY_POINTS[active.bodyPart] : null

  // Baloncuk yatay konumu — kenarlara taşmayı engelle.
  const bubbleW = 132
  const bubbleX = activeCoord
    ? Math.min(Math.max(activeCoord.x - bubbleW / 2, 4), 200 - bubbleW - 4)
    : 0
  const bubbleY = activeCoord ? Math.max(activeCoord.y - 52, 2) : 0

  return (
    <svg
      viewBox="0 0 200 440"
      className="w-full h-[55vh] max-h-[460px]"
      role="img"
      aria-label="Vücut silüeti"
    >
      {/* Baş */}
      <circle cx="100" cy="44" r="18" fill="#D0D0D0" stroke="#BDBDBD" strokeWidth="1.5" />
      {/* Gövde + kollar + bacaklar */}
      <path d={bodyPath} fill="#D0D0D0" stroke="#BDBDBD" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Ölçülmüş bölge noktaları */}
      {points.map((p) => {
        const coord = BODY_POINTS[p.bodyPart]
        if (!coord) return null
        const isActive = p.bodyPart === activePoint
        return (
          <g key={p.bodyPart} className="cursor-pointer">
            {isActive && (
              <circle
                cx={coord.x}
                cy={coord.y}
                r="11"
                fill="none"
                stroke="#E94560"
                strokeWidth="2"
                opacity="0.4"
              />
            )}
            <circle
              cx={coord.x}
              cy={coord.y}
              r={isActive ? 8 : 5}
              fill="#E94560"
              stroke="#fff"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => onPointClick && onPointClick(p.bodyPart)}
            />
          </g>
        )
      })}

      {/* Baloncuk — aktif nokta bilgisi */}
      {active && activeCoord && (
        <foreignObject x={bubbleX} y={bubbleY} width={bubbleW} height={44}>
          <div className="flex h-full items-center justify-center rounded-lg bg-white px-2 shadow-lg">
            <span className="text-center text-xs font-semibold text-accent leading-tight">
              {active.key}: {active.value} {active.unit}
            </span>
          </div>
        </foreignObject>
      )}
    </svg>
  )
}

export default BodySilhouette
