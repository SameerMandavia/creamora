import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { useCommerce } from '../../context/useCommerce'

function OrdersPage() {
  const { user } = useAuth()
  const { orders } = useCommerce()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setLoading(false))
    return () => window.cancelAnimationFrame(frame)
  }, [])
  if (!user) return <Navigate to="/login" replace />
  const userOrders = orders.filter((order) => order.customer?.email === user.email)
  if (loading) return <main className="account-page container-fluid px-4 px-lg-5"><div className="page-title"><span className="admin-skeleton admin-skeleton-kicker" /><span className="admin-skeleton account-skeleton-title" /></div><div className="orders-list order-skeleton-list">{[1, 2, 3].map((item) => <div className="order-skeleton-row" key={item}><span /><span /><span /><i /></div>)}</div></main>
  return <main className="account-page container-fluid px-4 px-lg-5"><div className="page-title"><div><span className="section-kicker">YOUR CREAMORA HISTORY</span><h1>My <em>orders.</em></h1></div></div>{userOrders.length ? <div className="orders-list">{userOrders.map((order) => <Link to={`/track/${order.id}`} className="order-row" key={order.id}><div><span>{order.id}</span><small>{new Date(order.date).toLocaleDateString()}</small></div><div><span>{order.items.length} item{order.items.length > 1 ? 's' : ''}</span><small>{order.status}</small></div><strong>₹{order.total}</strong><span className="order-track-link">Track order <i className="bi bi-truck" /></span></Link>)}</div> : <div className="empty-state"><i className="bi bi-receipt" /><h2>Your first scoop is still waiting.</h2><Link className="btn btn-brand" to="/shop">Explore the shop</Link></div>}</main>
}

export default OrdersPage
