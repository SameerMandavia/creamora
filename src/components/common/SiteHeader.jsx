import { Link } from 'react-router-dom'
import logo from '../../assets/Creamora Artisan Ice Cream Logo.png'

function SiteHeader() {
  return (
    <>
      <div className="announcement-bar"><span>✦</span> A little luxury, delivered to your door. <span>✦</span></div>
      <header className="site-header container-fluid px-4 px-lg-5">
        <Link className="brand-lockup" to="/" aria-label="Creamora home"><img src={logo} alt="Creamora Artisan Ice Cream Co." /></Link>
        <nav className="main-nav d-none d-lg-flex" aria-label="Primary navigation">
          <Link to="/">Home</Link><Link to="/shop">Shop</Link><Link to="/collections">Collections</Link><Link to="/cakes">Ice Cream Cakes</Link><Link to="/about">Our Story</Link><Link to="/contact">Contact</Link>
        </nav>
        <div className="header-actions" aria-label="Quick actions">
          <button type="button" aria-label="Search" className="icon-button"><i className="bi bi-search" /></button>
          <button type="button" aria-label="Wishlist" className="icon-button"><i className="bi bi-heart" /></button>
          <button type="button" aria-label="Account" className="icon-button"><i className="bi bi-person" /></button>
          <Link to="/cart" className="cart-button" aria-label="Cart, 0 items"><i className="bi bi-bag" /><span>0</span></Link>
        </div>
      </header>
    </>
  )
}

export default SiteHeader
