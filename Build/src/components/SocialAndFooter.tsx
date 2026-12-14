import { useRef, useState, type FormEvent } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { MaskedReveal, MarqueeButton } from './MotionPrimitives'

/**
 * Sections 7 & Footer: Asymmetrical Social Collage with staggered multi-speed
 * scroll parallax + Footer with overlapping dark newsletter card.
 */
export function SocialAndFooter() {
  const prefersReduced = useReducedMotion()
  const collageRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: collageRef,
    offset: ['start end', 'end start'],
  })

  const col1Y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [40, -40])
  const col2Y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-18, 18])
  const col3Y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [55, -55])

  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <>
      <section id="connect" ref={collageRef} className="collage-section">
        <div className="container-studio">
          <MaskedReveal>
            <h2 className="section-display-title">
              با ما در <span className="editorial-underline">اینستاگرام</span> همراه شوید
            </h2>
          </MaskedReveal>

          <div className="collage-grid">
            <motion.div className="collage-photo" style={{ height: '280px', y: col1Y }}>
              <img src="/images/golab-portrait.jpg" alt="روتین آبرسانی پوست" loading="lazy" />
            </motion.div>
            <motion.div className="collage-photo" style={{ height: '410px', y: col2Y }}>
              <img src="/images/philosophy-portrait.jpg" alt="درخشش طبیعی و مدرن پوست" loading="lazy" />
            </motion.div>
            <motion.div className="collage-photo" style={{ height: '320px', y: col3Y }}>
              <img src="/images/zaferan-portrait.jpg" alt="سرم‌های روشن‌کننده روزانه" loading="lazy" />
            </motion.div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <MarqueeButton href="#intro" label="@golab.skincare" />
          </div>
        </div>
      </section>

      <footer className="studio-footer">
        <div className="footer-banner-wrap">
          <div className="newsletter-card">
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem' }}>
              خبرنامه <span className="font-editorial">گلاب</span>
            </h3>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.68)', fontSize: '0.88rem' }}>
              معرفی فرمول‌های جدید و پیشنهادهای ویژه.
            </p>

            {subscribed ? (
              <p style={{ marginTop: '1.25rem', color: '#fde68a', fontSize: '0.9rem' }}>
                عضویت شما ثبت شد.
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="نشانی ایمیل..."
                  className="newsletter-input"
                  aria-label="نشانی ایمیل"
                />
                <button type="submit" className="circle-arrow white" aria-label="عضویت در خبرنامه">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5" />
                    <path d="m11 6-6 6 6 6" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="container-studio">
          <div className="footer-columns">
            <div>
              <div className="brand-wordmark" style={{ marginBottom: '0.65rem' }}>
                <span>گلاب</span>
                <span className="brand-wordmark-sub">Golāb</span>
              </div>
              <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.88rem', maxWidth: '260px' }}>
                مراقبت مدرن پوست؛ ترکیب علم آزمایشگاهی و فرمول‌های شفاف.
              </p>
            </div>

            <div>
              <h4 style={{ margin: '0 0 0.9rem', fontSize: '0.95rem' }}>کاوش</h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                <li><a href="#explore">فروشگاه</a></li>
                <li><a href="#philosophy">فلسفه ما</a></li>
                <li><a href="#ethos">استانداردها</a></li>
                <li><a href="#journal">مجله زیبایی</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ margin: '0 0 0.9rem', fontSize: '0.95rem' }}>محصولات</h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                <li><a href="#explore">درخشش خالص</a></li>
                <li><a href="#explore">ترکیب‌های فعال</a></li>
                <li><a href="#quality">پکیج‌های روتین</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ margin: '0 0 0.9rem', fontSize: '0.95rem' }}>تماس</h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                <li>تهران، خیابان فرشته</li>
                <li>hello@golab.beauty</li>
                <li>۰۲۱-۲۲۰۰۴۵۶۷</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© ۱۴۰۵ گلاب (Golāb). تمامی حقوق محفوظ است.</span>
            <span>مراقبت مدرن و آگاهانه پوست</span>
          </div>
        </div>
      </footer>
    </>
  )
}
