import { useState } from 'react'
import { ACTIVE_BLENDS_PRODUCTS, PURE_RADIANCE_PRODUCTS, type ProductItem } from '../data/golnarData'
import { MaskedReveal, ParallaxImage } from './MotionPrimitives'

interface ProductCardProps {
  product: ProductItem
  onAddToCart: (product: ProductItem) => void
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false)

  const handleAdd = () => {
    onAddToCart(product)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 900)
  }

  return (
    <article className="product-card" style={{ backgroundColor: product.surfaceColor }}>
      <div className="product-card-top">
        <button
          type="button"
          className={`product-bag-btn ${justAdded ? 'added' : ''}`}
          aria-label={`افزودن ${product.name} به سبد خرید`}
          onClick={handleAdd}
        >
          {justAdded ? (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          )}
        </button>
      </div>

      <div className="product-visual-stage">
        <div className="product-swatch-blob" style={{ backgroundColor: product.swatchColor }} />
        <img
          src={product.image}
          alt={product.name}
          className="product-card-photo"
          loading="lazy"
        />
      </div>

      <div className="product-card-meta">
        <h4>{product.name}</h4>
        <p>{product.subtitle}</p>
        <div className="product-price">{product.price}</div>
      </div>
    </article>
  )
}

export interface ProductShowcaseSectionProps {
  onAddToCart: (product: ProductItem) => void
}

/**
 * Section 3: Dual 50/50 split product line showcases with continuous
 * scroll-driven parallax portraits and hover-reactive product cards.
 */
export function ProductShowcaseSection({ onAddToCart }: ProductShowcaseSectionProps) {
  return (
    <section id="explore">
      <div className="container-studio explore-intro">
        <MaskedReveal>
          <h2 className="section-display-title">
            کشفِ <span className="editorial-underline">فرمول‌های فعال</span>
          </h2>
        </MaskedReveal>
        <span style={{ color: 'var(--ink-muted)', fontSize: '0.95rem' }}>
          روتین‌های هدفمند برای درخشش و بازسازی پوست
        </span>
      </div>

      {/* Row 1: Pure Radiance (Blush Rose #f0cbce) */}
      <div className="split-showcase">
        <ParallaxImage
          src="/images/golab-portrait.jpg"
          alt="لاین درخشش خالص"
          className="split-photo-pane"
          speed={11}
        />

        <div className="split-products-pane">
          <div className="split-products-header">
            <h3 className="split-products-title">
              درخشش <span className="font-editorial">خالص</span>
            </h3>
            <a href="#quality" className="circle-arrow" aria-label="مشاهده لاین درخشش خالص">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5" />
                <path d="m11 6-6 6 6 6" />
              </svg>
            </a>
          </div>

          <div className="products-carousel">
            {PURE_RADIANCE_PRODUCTS.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />
            ))}
          </div>

          <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
            سرامید و اسیدهای ملایم برای پوستی لطیف و یکدست.
          </p>
        </div>
      </div>

      {/* Row 2: Active Blends (Warm Stone #d8d0c4, Reversed 50/50 Split) */}
      <div className="split-showcase reversed">
        <ParallaxImage
          src="/images/zaferan-portrait.jpg"
          alt="لاین ترکیب‌های فعال"
          className="split-photo-pane"
          speed={11}
        />

        <div className="split-products-pane">
          <div className="split-products-header">
            <h3 className="split-products-title">
              ترکیب‌های <span className="font-editorial">فعال</span>
            </h3>
            <a href="#quality" className="circle-arrow" aria-label="مشاهده لاین ترکیب‌های فعال">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5" />
                <path d="m11 6-6 6 6 6" />
              </svg>
            </a>
          </div>

          <div className="products-carousel">
            {ACTIVE_BLENDS_PRODUCTS.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />
            ))}
          </div>

          <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
            ویتامین C، نیاسینامید و رتینال برای شفافیت و جوانی پوست.
          </p>
        </div>
      </div>
    </section>
  )
}
