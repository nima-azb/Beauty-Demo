import { useEffect, useState } from 'react'

export interface SmartHeaderProps {
  cartCount: number
  onOpenCart: () => void
}

/**
 * Smart sticky header: transparent over the hero, hides when scrolling down,
 * and reveals as a frosted white bar when scrolling up.
 */
export function SmartHeader({ cartCount, onOpenCart }: SmartHeaderProps) {
  const [isOverHero, setIsOverHero] = useState(true)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const currentY = window.scrollY
      const overHero = currentY < window.innerHeight * 0.72
      setIsOverHero(overHero)

      if (currentY > 120 && currentY > lastY) {
        setHidden(true)
      } else {
        setHidden(false)
      }
      lastY = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const headerClass = [
    'studio-header',
    isOverHero ? 'over-hero' : 'solid-active',
    hidden ? 'hidden-up' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <a href="#intro" className="brand-wordmark">
        <span>گلاب</span>
        <span className="brand-wordmark-sub">Golāb</span>
      </a>

      <nav className="nav-links" aria-label="منوی اصلی">
        <a href="#explore" className="nav-link">
          فروشگاه
        </a>
        <a href="#philosophy" className="nav-link">
          فلسفه ما
        </a>
        <a href="#ethos" className="nav-link">
          استانداردها
        </a>
        <a href="#journal" className="nav-link">
          مجله زیبایی
        </a>
      </nav>

      <div className="header-capsule">
        <button type="button" className="icon-btn" aria-label="سبد خرید" onClick={onOpenCart}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 7h12l1 13H5L6 7z" />
            <path d="M9 7a3 3 0 0 1 6 0" />
          </svg>
          <span>{cartCount > 0 ? cartCount : '۰'}</span>
        </button>
        <span className="header-capsule-divider" />
        <button type="button" className="icon-btn" aria-label="حساب کاربری">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c1.5-4 14.5-4 16 0" />
          </svg>
        </button>
      </div>
    </header>
  )
}
