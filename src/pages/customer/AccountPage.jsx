import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { useCommerce } from '../../context/useCommerce'

function AccountPage() {
  const { user, logout } = useAuth()
  const { orders } = useCommerce()
  if (!user) return <Navigate to="/login" replace />
  const userOrders = orders.filter((order) => order.customer?.email === user.email)
  return <main className="account-page container-fluid px-4 px-lg-5"><div className="page-title"><div><span className="section-kicker">THE SCOOP CLUB</span><h1>Hello, <em>{user.name}.</em></h1></div><button className="text-link account-logout" onClick={logout} type="button">Sign out <i className="bi bi-arrow-right" /></button></div><div className="account-grid"><Link to="/account/orders" className="account-card"><i className="bi bi-box-seam" /><span>My orders</span><small>{userOrders.length} orders to date</small></Link><Link to="/account/profile" className="account-card"><i className="bi bi-person" /><span>My profile</span><small>Personal details</small></Link><Link to="/wishlist" className="account-card"><i className="bi bi-heart" /><span>Wishlist</span><small>Saved scoops</small></Link><Link to="/account/profile#address" className="account-card"><i className="bi bi-geo-alt" /><span>Addresses</span><small>Delivery details</small></Link></div></main>
}

export default AccountPage
