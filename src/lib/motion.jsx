import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

// AURORA — ortak animasyon yardımcıları (tek kaynak).
// HomePage prototipinden birebir taşındı; her ekran buradan import eder.

export const container = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.03 } } }
export const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 320, damping: 27 } } }
export const tap = { scale: 0.97 }

export function Counter({ end, decimals = 0, duration = 1.3 }) {
  const count = useMotionValue(0)
  const text = useTransform(count, (v) => v.toFixed(decimals))
  useEffect(() => {
    const c = animate(count, end, { duration, ease: 'easeOut' })
    return c.stop
  }, [count, end, duration])
  return <motion.span>{text}</motion.span>
}
