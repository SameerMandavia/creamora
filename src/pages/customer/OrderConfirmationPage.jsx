import { Link, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { useCommerce } from '../../context/useCommerce'
import { readStorage } from '../../services/storageService'

function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { orders } = useCommerce()
  const savedOrder = readStorage('creamora_last_order', null)
  const order = orders.find((item) => item.id === orderId) || (savedOrder?.id === orderId ? savedOrder : null)
  useEffect(() => {
    if (order) {
      const isCakeOrder = order.items?.some((item) => item.category === 'Ice Cream Cakes')
      window.dispatchEvent(new CustomEvent('creamora:celebrate', { detail: { kind: isCakeOrder ? 'cake' : 'order', message: isCakeOrder ? 'Your celebration cake is being prepared.' : 'Your order is being prepared.', duration: 2400 } }))
    }
  }, [order])
  if (!order) return <main className="empty-state confirmation-page container-fluid px-4 px-lg-5"><i className="bi bi-receipt" /><h2>We couldn’t find that order.</h2><Link className="btn btn-brand" to="/shop">Return to shop</Link></main>
  return <main className="confirmation-page container-fluid px-4 px-lg-5"><div className="celebration-confetti" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} />)}</div><div className="confirmation-mark"><span className="confirmation-burst" aria-hidden="true" /><i className="bi bi-check2" /></div><span className="section-kicker">ORDER CONFIRMED</span><h1>Sweetness is <em>on its way.</em></h1><p className="confirmation-lede">Thank you, {order.customer.name}. We’ve saved your order and will keep you posted as it moves through our little kitchen.</p><div className="confirmation-card"><div><span>Order number</span><strong>{order.id}</strong></div><div><span>Payment</span><strong>{order.paymentMethod}</strong></div><div><span>Total</span><strong>₹{order.total}</strong></div></div><div className="confirmation-actions"><Link className="btn btn-brand" to="/shop">Continue shopping <i className="bi bi-arrow-right" /></Link><Link className="text-link" to="/account/orders">View my orders <i className="bi bi-arrow-right" /></Link></div></main>
}

export default OrderConfirmationPage
