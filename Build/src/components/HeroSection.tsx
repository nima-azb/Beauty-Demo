import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { HERO_FORMULAS } from '../data/golnarData'

/**
 * Interactive 100svh Hero with realistic looping videos of women
 * using beauty products—featuring smooth crossfades and pointer-reactive parallax.
 */
export function HeroSection() {
  const prefersReduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 18 })
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 18 })

  const current = HERO_FORMULAS[activeIndex]

  useEffect(() => {
    if (prefersReduced) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FORMULAS.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [prefersReduced])

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced) return
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - left) / width - 0.5) * -20
    const ny = ((e.clientY - top) / height - 0.5) * -14
    pointerX.set(nx)
    pointerY.set(ny)
  }

  return (
    <section
      id="intro"
      className="hero-section"
      style={{ backgroundColor: current.ambientBg }}
      onPointerMove={handlePointerMove}
    >
      <motion.div
        className="hero-canvas-layer"
        style={prefersReduced ? undefined : { x: smoothX, y: smoothY, scale: 1.05 }}
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          {prefersReduced ? (
            <img
              key={current.id}
              src={current.image}
              alt=""
              className="hero-bg-photo"
            />
          ) : (
            <motion.video
              key={current.id}
              src={current.video}
              poster={current.image}
              autoPlay
              muted
              loop
              playsInline
              className="hero-bg-photo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.18, 0.71, 0.11, 1] }}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-content" style={{ justifyContent: 'flex-end', gap: '2.75rem' }}>
        <div className="hero-center-copy">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
              transition={{ duration: 0.6, ease: [0.18, 0.71, 0.11, 1] }}
            >
              <h1 className="hero-title">
                {current.titleTop}
                <span className="hero-title-accent">{current.titleAccent}</span>
              </h1>
              <p className="hero-subtitle">{current.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-bottom-bar">
          <a href="#explore" className="hero-frosted-cta">
            <span className="hero-cta-text">مشاهده همه محصولات</span>
            <span className="circle-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5" />
                <path d="m11 6-6 6 6 6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
