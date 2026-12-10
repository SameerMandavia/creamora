import { Link } from 'react-router-dom'
import logo from '../../assets/Creamora Artisan Ice Cream Logo.png'
import { useCommerce } from '../../context/useCommerce'
import { useAuth } from '../../context/useAuth'

function SiteHeader() {
  const { cartCount } = useCommerce()
  const { user } = useAuth()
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
          <Link to="/wishlist" aria-label="Wishlist" className="icon-button"><i className="bi bi-heart" /></Link>
          <Link to={user ? '/account' : '/login'} aria-label="Account" className="icon-button"><i className="bi bi-person" /></Link>
          <Link to="/cart" className="cart-button" aria-label={`Cart, ${cartCount} items`}><i className="bi bi-bag" /><span>{cartCount}</span></Link>
        </div>
      </header>
    </>
  )
}

export default SiteHeader
