import { Link, Navigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { useCommerce } from '../../context/useCommerce'

const timeline = [
  ['Order placed', 'We’ve received your sweet request.', 'bi-receipt'],
  ['Preparing', 'Your flavours are being churned and packed.', 'bi-box-seam'],
  ['Out for delivery', 'Your little luxury is on its way.', 'bi-truck'],
  ['Delivered', 'Time for the first scoop.', 'bi-heart'],
]

function OrderDetailsPage() {
  const { user } = useAuth()
  const { orderId } = useParams()
  const { orders } = useCommerce()
  if (!user) return <Navigate to="/login" replace />
  const order = orders.find((item) => item.id === orderId && item.customer?.email === user.email)
  if (!order) return <main className="empty-state container-fluid px-4 px-lg-5"><h2>Order not found.</h2><Link className="btn btn-brand" to="/account/orders">Back to orders</Link></main>

  // Admin updates use slightly different casing/spelling than older orders.
  // Normalize before resolving the active timeline step so the delivery state
  // always drives the correct visual step and truck animation.
  const normalizedStatus = String(order.status || 'Pending').trim().toLowerCase().replace(/[-_]+/g, ' ').replace(/\s+/g, ' ')
  const statusIndex = {
    pending: 0,
    confirmed: 0,
    processing: 1,
    preparing: 1,
    shipped: 2,
    'out for delivery': 2,
    delivered: 3,
  }[normalizedStatus] ?? 0
  const isCancelled = normalizedStatus === 'cancelled'

  return <main className="account-page container-fluid px-4 px-lg-5"><Link className="back-link" to="/account/orders"><i className="bi bi-arrow-left" /> All orders</Link><div className="page-title"><div><span className="section-kicker">ORDER {order.id} · TRACKING</span><h1>On its <em>way.</em></h1></div><span className={`status-pill ${isCancelled ? 'status-cancelled' : ''}`}>{order.status}</span></div>
    <section className={`delivery-timeline ${isCancelled ? 'is-cancelled' : ''}`} style={{ '--delivery-progress': `${isCancelled ? 0 : (statusIndex / 3) * 100}%` }} aria-label="Order delivery progress"><div className="timeline-track" />{timeline.map(([label, copy, icon], index) => { const isCurrent = index === statusIndex && !isCancelled; return <div className={`timeline-step ${index <= statusIndex && !isCancelled ? 'is-complete' : ''} ${isCurrent ? 'is-current' : ''}`} key={label}><span className="timeline-icon"><i className={`bi ${icon} ${isCurrent && icon === 'bi-truck' ? 'is-truck-active' : ''}`} /></span><strong>{label}</strong><small>{index === 0 ? new Date(order.date).toLocaleDateString() : copy}</small></div> })}</section>
    <div className="order-detail-grid"><div className="orders-list">{order.items.map((item) => <div className="order-row order-detail-row" key={item.key}><img src={item.image} alt={item.name} /><div><span>{item.name}</span><small>{item.size} · × {item.quantity}</small></div><strong>₹{item.price * item.quantity}</strong></div>)}</div><aside className="cart-summary"><span className="section-kicker">DELIVERY DETAILS</span><p>{order.customer.name}<br />{order.customer.address}<br />{order.customer.city}, {order.customer.state} {order.customer.postalCode}</p><hr /><div><span>Total</span><strong>₹{order.total}</strong></div><small>{order.paymentMethod}</small></aside></div>
  </main>
}

export default OrderDetailsPage
