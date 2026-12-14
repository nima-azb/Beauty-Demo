import { JOURNAL_ARTICLES } from '../data/golnarData'
import { MaskedReveal } from './MotionPrimitives'

/**
 * Section 6: Dark Onyx (#1F1E1C) Editorial Journal band
 * with sharp-cornered white cards for visual contrast.
 */
export function JournalSection() {
  const featured = JOURNAL_ARTICLES.find((a) => a.featured) ?? JOURNAL_ARTICLES[0]
  const secondary = JOURNAL_ARTICLES.filter((a) => a.id !== featured.id)

  return (
    <section id="journal" className="journal-section">
      <div className="container-studio">
        <div className="journal-grid">
          <article className="journal-card">
            <div className="journal-card-media" style={{ height: '380px' }}>
              <img src={featured.image} alt={featured.title} loading="lazy" />
            </div>
            <div className="journal-card-body">
              <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                {featured.tag} · {featured.date}
              </span>
              <h3>{featured.title}</h3>
              <p>{featured.excerpt}</p>
              <a
                href="#journal"
                style={{
                  marginTop: 'auto',
                  fontWeight: 600,
                  textDecoration: 'underline',
                  textUnderlineOffset: '5px',
                }}
              >
                مطالعه مقاله
              </a>
            </div>
          </article>

          <div className="journal-secondary-col">
            <div style={{ textAlign: 'center', paddingBlock: '0.75rem' }}>
              <MaskedReveal>
                <h2 className="section-display-title" style={{ color: '#ffffff' }}>
                  مجله <span className="editorial-underline">زیبایی مدرن</span>
                </h2>
              </MaskedReveal>
              <p style={{ color: 'rgba(255,255,255,0.68)', maxWidth: '420px', marginInline: 'auto' }}>
                یادداشت‌های کوتاه درباره ترکیبات فعال و روتین‌های هدفمند.
              </p>
            </div>

            <div className="journal-two-cards">
              {secondary.map((article) => (
                <article key={article.id} className="journal-card">
                  <div className="journal-card-media" style={{ height: '190px' }}>
                    <img src={article.image} alt={article.title} loading="lazy" />
                  </div>
                  <div className="journal-card-body">
                    <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                      {article.tag} · {article.date}
                    </span>
                    <h3 style={{ fontSize: '1rem' }}>{article.title}</h3>
                    <p style={{ fontSize: '0.84rem' }}>{article.excerpt}</p>
                  </div>
                </article>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.85rem' }}>
              <span>همه مقالات</span>
              <a href="#journal" className="circle-arrow white" aria-label="مشاهده همه مقالات">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5" />
                  <path d="m11 6-6 6 6 6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
