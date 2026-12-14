import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { MarqueeButton } from './MotionPrimitives'

/**
 * Section 4: Monumental Ethos band on warm neutral (#F6F3EE)
 * with continuous scroll parallax and clinical transparency callouts.
 */
export function EthosSection() {
  const prefersReduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const floatY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [40, -40])
  const smearY1 = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [60, -70])
  const smearY2 = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-50, 60])

  return (
    <section id="ethos" ref={ref} className="ethos-section">
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '18%',
          right: '8%',
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, #f5d0d4, #d98a92)',
          opacity: 0.45,
          filter: 'blur(2px)',
          y: smearY1,
        }}
      />
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: '160px',
          height: '160px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #f3e2c4, #cfa362)',
          opacity: 0.4,
          filter: 'blur(2px)',
          y: smearY2,
        }}
      />

      <div className="container-studio" style={{ position: 'relative', zIndex: 2 }}>
        <motion.h2 className="ethos-display" style={{ y: floatY }}>
          <span>شفافیتِ مطلق.</span>
          <span className="line-offset">
            هیچ‌چیز <span className="font-editorial">پنهان</span> نیست.
          </span>
        </motion.h2>

        <div className="ethos-footer-row">
          <MarqueeButton href="#philosophy" label="فلسفه فرمولاسیون" />

          <div className="ethos-checks">
            <div className="ethos-check-item">
              <div className="ethos-check-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <div>
                <strong>۱۰۰٪ فرمولاسیون شفاف</strong>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                  اعلام دقیق درصد هر ماده فعال
                </div>
              </div>
            </div>

            <div className="ethos-check-item">
              <div className="ethos-check-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div>
                <strong>تأییدشده بالینی</strong>
                <div style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
                  آزمایش‌شده برای اثربخشی و ایمنی
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
