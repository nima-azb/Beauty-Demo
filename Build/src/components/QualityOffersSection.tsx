import { MaskedReveal, MarqueeButton } from './MotionPrimitives'

/**
 * Section 5: 50/50 Quality & Seasonal Offers Split.
 */
export function QualityOffersSection() {
  return (
    <section id="quality" className="quality-offers-grid">
      <div className="quality-pane">
        <MaskedReveal>
          <h2 className="section-display-title" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.8rem)' }}>
            کیفیتِ <span className="editorial-underline">اثبات‌شده،</span> همیشه مقدم بر کمیت.
          </h2>
          <p style={{ color: 'var(--ink-muted)', marginTop: '1rem', maxWidth: '400px' }}>
            بسته‌بندی شیشه‌ای مقاوم در برابر نور برای حفظ پایداری ویتامین‌ها و پپتیدها.
          </p>
        </MaskedReveal>

        <div>
          <MarqueeButton href="#explore" label="استانداردهای آزمایشگاهی" />
        </div>
      </div>

      <div className="offers-pane">
        <div className="offers-glass-box">
          <h3 style={{ margin: '0 0 0.5rem', fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)' }}>
            روتین‌های <span className="font-editorial">هوشمند</span>
          </h3>
          <p style={{ margin: '0 0 1.25rem', color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
            ۱۵٪ تخفیف ویژه با خرید پکیج کامل درخشش و بازسازی.
          </p>
          <a
            href="#explore"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', fontWeight: 600 }}
          >
            <span>خرید پکیج کامل</span>
            <span className="circle-arrow" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
