import { Link, useLocation } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import logo from '../../assets/creamora-logo-transparent.png'
import { useCommerce } from '../../context/useCommerce'
import { useAuth } from '../../context/useAuth'

function SiteHeader() {
  const { cart, cartCount, cartTotal, changeQuantity } = useCommerce()
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cartBump, setCartBump] = useState(false)
  const [flyItem, setFlyItem] = useState(null)
  const cartTriggerRef = useRef(null)
  const cartCloseRef = useRef(null)
  const cartDrawerRef = useRef(null)
  const cartWasOpenRef = useRef(false)
  const [theme, setTheme] = useState(() => {
    const storedTheme = window.localStorage.getItem('creamora_theme')
    return storedTheme === 'dusk' ? 'day' : storedTheme || 'day'
  })
  const themeOptions = ['day', 'summer', 'monsoon', 'winter', 'festive']
  const previousCartCount = useRef(cartCount)
  const location = useLocation()
  const navItems = [['Home', '/'], ['Shop', '/shop'], ['Ice Cream Cakes', '/cakes'], ['Our Story', '/about'], ['Contact', '/contact']]
  const isActive = (to) => to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)

  useEffect(() => {
    if (cartCount > previousCartCount.current) {
      setCartBump(true)
      const timer = window.setTimeout(() => setCartBump(false), 450)
      previousCartCount.current = cartCount
      return () => window.clearTimeout(timer)
    }
    previousCartCount.current = cartCount
    return undefined
  }, [cartCount])

  useEffect(() => {
    if (!cartOpen) {
      if (cartWasOpenRef.current) cartTriggerRef.current?.focus({ preventScroll: true })
      return undefined
    }
    cartWasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    cartCloseRef.current?.focus({ preventScroll: true })
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setCartOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = cartDrawerRef.current?.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [cartOpen])

  useEffect(() => {
    const handleFlyToCart = (event) => {
      const detail = event.detail || {}
      setFlyItem({ ...detail, id: Date.now() })
      window.setTimeout(() => setFlyItem(null), 700)
    }
    window.addEventListener('creamora:fly-to-cart', handleFlyToCart)
    return () => window.removeEventListener('creamora:fly-to-cart', handleFlyToCart)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('creamora_theme', theme)
    window.dispatchEvent(new CustomEvent('creamora:theme-change', { detail: { theme } }))
  }, [theme])

  return (
    <>
      <div className="announcement-bar"><span>✦</span> A little luxury, delivered to your door. <span>✦</span></div>
      <header className="site-header container-fluid px-4 px-lg-5">
        <Link className="brand-lockup" to="/" aria-label="Creamora home"><img src={logo} alt="Creamora Artisan Ice Cream Co." /></Link>
        <nav className="main-nav d-none d-lg-flex" aria-label="Primary navigation">
          {navItems.map(([label, to]) => <Link className={isActive(to) ? 'active' : ''} aria-current={isActive(to) ? 'page' : undefined} to={to} key={label}>{label}</Link>)}
        </nav>
        <button className="mobile-menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><i className={menuOpen ? 'bi bi-x-lg' : 'bi bi-list'} /></button>
        <div className="header-actions" aria-label="Quick actions">
          <Link to="/shop" aria-label="Search products" className="icon-button"><i className="bi bi-search" /></Link>
          <Link to="/wishlist" aria-label="Wishlist" className="icon-button"><i className="bi bi-heart" /></Link>
          <Link to={user ? '/account' : '/login'} aria-label="Account" className="icon-button"><i className="bi bi-person" /></Link>
          <button type="button" className="icon-button theme-toggle" onClick={() => setTheme(themeOptions[(themeOptions.indexOf(theme) + 1) % themeOptions.length])} aria-label={`Switch seasonal theme (currently ${theme})`} title={`Theme: ${theme}`}><i className={theme === 'day' || theme === 'winter' ? 'bi bi-moon-stars' : theme === 'monsoon' ? 'bi bi-cloud-rain' : 'bi bi-sun'} /></button>
          <button ref={cartTriggerRef} type="button" className={`cart-button ${cartBump ? 'cart-button-bump' : ''}`} onClick={() => setCartOpen(true)} aria-label={`Open bag, ${cartCount} items`} aria-expanded={cartOpen}>
            <i className="bi bi-bag" />{cartCount > 0 && <span>{cartCount}</span>}
          </button>
        </div>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(([label, to]) => <Link className={isActive(to) ? 'active' : ''} aria-current={isActive(to) ? 'page' : undefined} onClick={() => setMenuOpen(false)} to={to} key={label}>{label}<i className="bi bi-arrow-up-right" /></Link>)}</nav>}

      {cartOpen && <div className="cart-drawer-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}>
        <aside ref={cartDrawerRef} className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your Creamora bag" onMouseDown={(event) => event.stopPropagation()}>
          <div className="cart-drawer-header"><div><span className="section-kicker">YOUR CREAMORA BAG</span><h2>A little <em>indulgence.</em></h2></div><button ref={cartCloseRef} type="button" className="cart-drawer-close" onClick={() => setCartOpen(false)} aria-label="Close bag"><i className="bi bi-x-lg" /></button></div>
          {cart.length ? <>
            <div className="cart-drawer-items">{cart.map((item) => <div className="cart-drawer-item" key={item.key}><img src={item.image} alt="" /><div><strong>{item.name}</strong><small>{item.size} · ₹{item.price}</small><div className="cart-drawer-quantity"><button type="button" onClick={() => changeQuantity(item.key, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>−</button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.key, item.quantity + 1)} aria-label={`Increase ${item.name}`}>+</button></div></div><b>₹{item.price * item.quantity}</b></div>)}</div>
            <div className="cart-drawer-footer"><div><span>Subtotal</span><strong>₹{cartTotal}</strong></div><small>Taxes included · Chilled delivery</small><Link className="btn btn-brand w-100 text-center" to="/checkout" onClick={() => setCartOpen(false)}>Checkout <i className="bi bi-arrow-right" /></Link><Link className="cart-drawer-full-link" to="/cart" onClick={() => setCartOpen(false)}>View full bag <i className="bi bi-arrow-up-right" /></Link></div>
          </> : <div className="cart-drawer-empty"><div className="empty-illustration empty-illustration-cart" aria-hidden="true"><span /><span /><span /><i className="bi bi-bag-heart" /></div><h3>Your bag is waiting.</h3><p>Add something delicious to get started.</p><Link className="btn btn-brand" to="/shop">Explore flavours <i className="bi bi-arrow-right" /></Link></div>}
        </aside>
      </div>}
      {flyItem && <img className="fly-to-cart" src={flyItem.image} alt="" style={{ '--fly-x': `${flyItem.x}px`, '--fly-y': `${flyItem.y}px` }} />}
    </>
  )
}

export default SiteHeader
