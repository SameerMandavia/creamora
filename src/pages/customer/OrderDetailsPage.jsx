import { Link, Navigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { useCommerce } from '../../context/useCommerce'

function OrderDetailsPage() {
  const { user } = useAuth()
  const { orderId } = useParams()
  const { orders } = useCommerce()
  if (!user) return <Navigate to="/login" replace />
  const order = orders.find((item) => item.id === orderId && item.customer?.email === user.email)
  if (!order) return <main className="empty-state container-fluid px-4 px-lg-5"><h2>Order not found.</h2><Link className="btn btn-brand" to="/account/orders">Back to orders</Link></main>
  return <main className="account-page container-fluid px-4 px-lg-5"><Link className="back-link" to="/account/orders"><i className="bi bi-arrow-left" /> All orders</Link><div className="page-title"><div><span className="section-kicker">ORDER {order.id}</span><h1>On its <em>way.</em></h1></div><span className="status-pill">{order.status}</span></div><div className="order-detail-grid"><div className="orders-list">{order.items.map((item) => <div className="order-row order-detail-row" key={item.key}><img src={item.image} alt={item.name} /><div><span>{item.name}</span><small>{item.size} · × {item.quantity}</small></div><strong>₹{item.price * item.quantity}</strong></div>)}</div><aside className="cart-summary"><span className="section-kicker">DELIVERY DETAILS</span><p>{order.customer.name}<br />{order.customer.address}<br />{order.customer.city}, {order.customer.state} {order.customer.postalCode}</p><hr /><div><span>Total</span><strong>₹{order.total}</strong></div><small>{order.paymentMethod}</small></aside></div></main>
}

export default OrderDetailsPage
