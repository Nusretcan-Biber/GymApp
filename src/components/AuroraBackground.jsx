import { motion } from 'framer-motion'

// AURORA GLASS — akan renkli blur blob katmanı.
// Ana sekme ekranlarında koyu zeminin arkasında reuse edilir.
// pointer-events-none + overflow-hidden → etkileşimi/yatay scroll'u engeller.
const blobs = [
  {
    color: '#7C5CFF',
    className: 'w-[108cqw] h-[108cqw] -top-24 -left-20',
    animate: { x: [0, 60, -20, 0], y: [0, 40, 80, 0], scale: [1, 1.15, 0.95, 1] },
    duration: 16,
  },
  {
    color: '#7C3AED',
    className: 'w-[92cqw] h-[92cqw] top-1/3 -right-24',
    animate: { x: [0, -50, 30, 0], y: [0, 60, -30, 0], scale: [1, 0.9, 1.2, 1] },
    duration: 18,
  },
  {
    color: '#06B6D4',
    className: 'w-[82cqw] h-[82cqw] -bottom-24 left-1/4',
    animate: { x: [0, 40, -40, 0], y: [0, -50, 20, 0], scale: [1, 1.2, 0.95, 1] },
    duration: 14,
  },
]

function AuroraBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl opacity-40 ${b.className}`}
          style={{ backgroundColor: b.color }}
          animate={b.animate}
          transition={{
            duration: b.duration,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
        />
      ))}
    </div>
  )
}

export default AuroraBackground
