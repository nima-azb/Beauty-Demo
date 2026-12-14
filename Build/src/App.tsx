import { useCallback, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { Preloader } from './components/Preloader'
import { SmartHeader } from './components/SmartHeader'
import { HeroSection } from './components/HeroSection'
import { PhilosophySection } from './components/PhilosophySection'
import { ProductShowcaseSection } from './components/ProductShowcaseSection'
import { EthosSection } from './components/EthosSection'
import { QualityOffersSection } from './components/QualityOffersSection'
import { JournalSection } from './components/JournalSection'
import { SocialAndFooter } from './components/SocialAndFooter'
import { CartDrawer, type CartEntry } from './components/CartDrawer'
import { CustomScrollbar } from './components/MotionPrimitives'
import type { ProductItem } from './data/golnarData'

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)
  const [cartItems, setCartItems] = useState<CartEntry[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
  }, [])

  const handleAddToCart = useCallback((product: ProductItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { product, qty: 1 }]
    })
  }, [])

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    )
  }, [])

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0)

  return (
    <>
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <CustomScrollbar />
      <SmartHeader cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
      />
      <main>
        <HeroSection />
        <PhilosophySection />
        <ProductShowcaseSection onAddToCart={handleAddToCart} />
        <EthosSection />
        <QualityOffersSection />
        <JournalSection />
        <SocialAndFooter />
      </main>
    </>
  )
}

export default App
