import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

function toPersianNumber(num: number): string {
  return String(num)
    .padStart(2, '0')
    .replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d)
}

export interface PreloaderProps {
  onComplete: () => void
}

/**
 * Split-curtain preloader inspired by TrueKind's dual-panel reveal
 * with a vertical hairline and Persian editorial counter.
 */
export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion()
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (prefersReduced) {
      onComplete()
      return
    }

    const start = performance.now()
    const duration = 950

    let rafId = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * 100))

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 650)
        }, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete, prefersReduced])

  if (prefersReduced) return null

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="preloader"
          aria-hidden="true"
          exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.35 } }}
        >
          <motion.div
            className="preloader-half right"
            exit={{ y: '-100%', transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          />
          <motion.div
            className="preloader-half left"
            exit={{ y: '100%', transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] } }}
          />
          <motion.div
            className="preloader-line"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            exit={{ scaleY: 0, transition: { duration: 0.35 } }}
            transition={{ duration: 0.7, ease: [0.18, 0.71, 0.11, 1] }}
          />
          <motion.div
            className="preloader-counter"
            exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.28 } }}
          >
            <span>{toPersianNumber(count)}</span>
            <span className="preloader-brand">گلاب · GOLĀB</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
