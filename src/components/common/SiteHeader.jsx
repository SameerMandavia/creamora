import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import logo from '../../assets/creamora-logo-transparent.png'
import { useCommerce } from '../../context/useCommerce'
import { useAuth } from '../../context/useAuth'

function SiteHeader() {
  const { cartCount } = useCommerce()
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navItems = [['Home', '/'], ['Shop', '/shop'], ['Ice Cream Cakes', '/cakes'], ['Our Story', '/about'], ['Contact', '/contact']]
  const isActive = (to) => to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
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
          <Link to="/cart" className="cart-button" aria-label={`Cart, ${cartCount} items`}><i className="bi bi-bag" />{cartCount > 0 && <span>{cartCount}</span>}</Link>
        </div>
      </header>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navItems.map(([label, to]) => <Link className={isActive(to) ? 'active' : ''} aria-current={isActive(to) ? 'page' : undefined} onClick={() => setMenuOpen(false)} to={to} key={label}>{label}<i className="bi bi-arrow-up-right" /></Link>)}</nav>}
    </>
  )
}

export default SiteHeader
