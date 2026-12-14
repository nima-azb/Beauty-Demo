import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { ProductItem } from '../data/golnarData'

export interface CartEntry {
  product: ProductItem
  qty: number
}

export interface CartDrawerProps {
  isOpen: boolean
  items: CartEntry[]
  onClose: () => void
  onUpdateQty: (id: string, delta: number) => void
}

/**
 * Clean RTL slide-over shopping bag drawer with quantity controls.
 */
export function CartDrawer({ isOpen, items, onClose, onUpdateQty }: CartDrawerProps) {
  const prefersReduced = useReducedMotion()
  const totalCount = items.reduce((sum, entry) => sum + entry.qty, 0)
  const totalPrice = items.reduce((sum, entry) => sum + entry.product.priceValue * entry.qty, 0)
  const formattedTotal = `${totalPrice.toLocaleString('fa-IR')} تومان`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cart-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.aside
            className="cart-drawer"
            aria-label="سبد خرید"
            initial={prefersReduced ? { opacity: 1 } : { x: '-100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '-100%' }}
            transition={{ duration: 0.35, ease: [0.18, 0.71, 0.11, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-drawer-header">
              <div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>سبد خرید شما</h3>
                <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {totalCount > 0 ? `${totalCount} محصول انتخاب‌شده` : 'سبد خرید در حال حاضر خالی است'}
                </span>
              </div>
              <button
                type="button"
                className="cart-close-btn"
                aria-label="بستن سبد خرید"
                onClick={onClose}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="cart-items-list">
              {items.length === 0 ? (
                <div style={{ textAlign: 'center', marginBlock: 'auto', color: 'var(--ink-muted)' }}>
                  <p style={{ marginBottom: '1rem' }}>هنوز محصولی به سبد خرید اضافه نشده است.</p>
                  <a href="#explore" className="btn-marquee" onClick={onClose}>
                    مشاهده محصولات
                  </a>
                </div>
              ) : (
                items.map(({ product, qty }) => (
                  <div key={product.id} className="cart-item-row">
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.94rem' }}>{product.name}</strong>
                      <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{product.price}</span>
                    </div>
                    <div className="cart-qty-controls">
                      <button
                        type="button"
                        className="cart-qty-btn"
                        aria-label="افزایش تعداد"
                        onClick={() => onUpdateQty(product.id, 1)}
                      >
                        +
                      </button>
                      <span style={{ fontSize: '0.88rem', minWidth: '18px', textAlign: 'center' }}>{qty}</span>
                      <button
                        type="button"
                        className="cart-qty-btn"
                        aria-label="کاهش تعداد"
                        onClick={() => onUpdateQty(product.id, -1)}
                      >
                        −
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-drawer-footer">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  <span>ارسال</span>
                  <span>رایگان</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
                  <span>جمع کل</span>
                  <span>{formattedTotal}</span>
                </div>
                <button type="button" className="cart-checkout-btn" onClick={onClose}>
                  تکمیل سفارش
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
