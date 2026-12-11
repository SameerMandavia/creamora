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

  const statusIndex = { Pending: 0, Processing: 1, Shipped: 2, 'Out for delivery': 2, Delivered: 3 }[order.status] ?? 0
  const isCancelled = order.status === 'Cancelled'

  return <main className="account-page container-fluid px-4 px-lg-5"><Link className="back-link" to="/account/orders"><i className="bi bi-arrow-left" /> All orders</Link><div className="page-title"><div><span className="section-kicker">ORDER {order.id}</span><h1>On its <em>way.</em></h1></div><span className={`status-pill ${isCancelled ? 'status-cancelled' : ''}`}>{order.status}</span></div>
    <section className={`delivery-timeline ${isCancelled ? 'is-cancelled' : ''}`} style={{ '--delivery-progress': `${isCancelled ? 0 : (statusIndex / 3) * 100}%` }} aria-label="Order delivery progress"><div className="timeline-track" />{timeline.map(([label, copy, icon], index) => <div className={`timeline-step ${index <= statusIndex && !isCancelled ? 'is-complete' : ''} ${index === statusIndex && !isCancelled ? 'is-current' : ''}`} key={label}><span className="timeline-icon"><i className={`bi ${icon}`} /></span><strong>{label}</strong><small>{index === 0 ? new Date(order.date).toLocaleDateString() : copy}</small></div>)}</section>
    <div className="order-detail-grid"><div className="orders-list">{order.items.map((item) => <div className="order-row order-detail-row" key={item.key}><img src={item.image} alt={item.name} /><div><span>{item.name}</span><small>{item.size} · × {item.quantity}</small></div><strong>₹{item.price * item.quantity}</strong></div>)}</div><aside className="cart-summary"><span className="section-kicker">DELIVERY DETAILS</span><p>{order.customer.name}<br />{order.customer.address}<br />{order.customer.city}, {order.customer.state} {order.customer.postalCode}</p><hr /><div><span>Total</span><strong>₹{order.total}</strong></div><small>{order.paymentMethod}</small></aside></div>
  </main>
}

export default OrderDetailsPage
