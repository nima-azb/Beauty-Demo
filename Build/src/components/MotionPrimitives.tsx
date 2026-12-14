import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export interface MaskedRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * TrueKind-style masked text/element reveal: slides up from an overflow-hidden mask.
 */
export function MaskedReveal({ children, delay = 0, className }: MaskedRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <div className={className} style={{ overflow: 'hidden' }}>
      <motion.div
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.78, delay, ease: [0.18, 0.71, 0.11, 1] }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export interface ParallaxImageProps {
  src: string
  alt: string
  className?: string
  speed?: number
}

/**
 * Continuous scroll-driven vertical parallax inside an overflow-hidden frame.
 */
export function ParallaxImage({ src, alt, className, speed = 10 }: ParallaxImageProps) {
  const prefersReduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ['0%', '0%'] : [`-${speed}%`, `${speed}%`],
  )

  return (
    <div ref={ref} className={className} style={{ overflow: 'hidden', position: 'relative' }}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          y,
          scale: 1.18,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          willChange: 'transform',
        }}
      />
    </div>
  )
}

export interface MarqueeButtonProps {
  href: string
  label: string
  className?: string
}

/**
 * TrueKind signature pill button: on hover, fades static text and reveals
 * a continuous horizontal marquee track.
 */
export function MarqueeButton({ href, label, className = '' }: MarqueeButtonProps) {
  return (
    <a href={href} className={`btn-marquee ${className}`}>
      <span className="btn-marquee-static">{label}</span>
      <span className="btn-marquee-track" aria-hidden="true">
        <span>{label}</span>
        <span>·</span>
        <span>{label}</span>
        <span>·</span>
        <span>{label}</span>
        <span>·</span>
      </span>
    </a>
  )
}

/**
 * Custom edge scrollbar thumb synced smoothly to page scroll progress.
 */
export function CustomScrollbar() {
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 })
  const topPercent = useTransform(smoothProgress, [0, 1], ['2%', '86%'])

  if (prefersReduced) return null

  return (
    <div className="custom-scrollbar" aria-hidden="true">
      <motion.div className="custom-scrollbar-thumb" style={{ top: topPercent }} />
    </div>
  )
}
