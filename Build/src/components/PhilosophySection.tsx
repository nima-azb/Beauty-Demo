import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PHILOSOPHY_PILLARS, type PillarItem } from '../data/golnarData'
import { MaskedReveal } from './MotionPrimitives'

function PillarIcon({ icon }: { icon: PillarItem['icon'] }) {
  switch (icon) {
    case 'shield':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
          <path d="m9.5 12 1.8 1.8 3.5-3.6" />
        </svg>
      )
    case 'drop':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2.5s6 6.8 6 11.2a6 6 0 1 1-12 0C6 9.3 12 2.5 12 2.5z" />
          <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      )
    case 'spark':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
          <path d="M18.5 16.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" />
        </svg>
      )
    case 'lab':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 3h6" />
          <path d="M10 3v6l-4.8 8.2A2 2 0 0 0 6.9 20h10.2a2 2 0 0 0 1.7-2.8L14 9V3" />
          <path d="M8.5 14h7" />
        </svg>
      )
  }
}

/**
 * Section 2: Modern skincare philosophy with oval-masked portrait,
 * scroll-drawn curved pointer arrow, and 2x2 alabaster pillar cards.
 */
export function PhilosophySection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [20, -20])

  return (
    <section id="philosophy" ref={sectionRef} className="philosophy-section">
      <div className="container-studio">
        <div className="philosophy-header">
          <MaskedReveal>
            <h2 className="section-display-title">
              پاک، هوشمند، مؤثر —{' '}
              <span className="editorial-underline">زیباییِ مدرن.</span>
            </h2>
          </MaskedReveal>

          <MaskedReveal delay={0.1}>
            <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
              فرمولاسیون‌های دقیق بر پایه علم روز پوست و مواد مؤثره فعال.
            </p>
          </MaskedReveal>
        </div>

        <div className="philosophy-grid">
          <div className="oval-portrait-stage">
            <motion.div className="oval-mask-frame" style={{ y: portraitY }}>
              <img
                src="/images/philosophy-portrait.jpg"
                alt="پرتره زیبایی مدرن با پوست شفاف و درخشان"
                loading="lazy"
              />
            </motion.div>

            <svg
              width="120"
              height="90"
              viewBox="0 0 120 90"
              fill="none"
              aria-hidden="true"
              style={{ position: 'absolute', bottom: '4%', left: '0', pointerEvents: 'none' }}
            >
              <motion.path
                d="M110 12 C 70 12, 42 36, 16 74"
                stroke="#35322e"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.1, ease: [0.18, 0.71, 0.11, 1] }}
              />
              <motion.path
                d="M12 61 L 15 76 L 30 71"
                stroke="#35322e"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.7 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.45, delay: 0.85 }}
              />
            </svg>
          </div>

          <div className="pillars-grid">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => (
              <motion.article
                key={pillar.id}
                className="pillar-card"
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.18, 0.71, 0.11, 1] }}
              >
                <div className="pillar-icon-circle">
                  <PillarIcon icon={pillar.icon} />
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
