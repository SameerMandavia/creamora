import { Link } from 'react-router-dom'
import { useCommerce } from '../../context/useCommerce'
import { readStorage } from '../../services/storageService'

function CartPage() {
  const { cart, cartTotal, changeQuantity } = useCommerce()
  const delivery = Number(readStorage('creamora_settings', { delivery: 0 }).delivery || 0)
  const total = cartTotal + delivery
  return <main className="cart-page container-fluid px-4 px-lg-5"><div className="page-title"><span className="section-kicker">YOUR CREAMORA BAG</span><h1>Sweet things, <em>collected.</em></h1></div>{cart.length === 0 ? <div className="empty-state cart-empty"><div className="empty-illustration empty-illustration-cart" aria-hidden="true"><span /><span /><span /><i className="bi bi-bag-heart" /></div><h2>Your bag is waiting.</h2><p>Fill it with something delicious.</p><Link className="btn btn-brand" to="/shop">Explore flavours <i className="bi bi-arrow-right" /></Link></div> : <div className="cart-layout"><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.key}><img src={item.image} alt={item.name} /><div className="cart-item-copy"><span>{item.size}</span><h3>{item.name}</h3><p>₹{item.price}</p></div><div className="quantity-row"><button type="button" onClick={() => changeQuantity(item.key, item.quantity - 1)}>−</button><span>{item.quantity}</span><button type="button" onClick={() => changeQuantity(item.key, item.quantity + 1)}>+</button></div><strong>₹{item.price * item.quantity}</strong></div>)}</div><aside className="cart-summary"><span className="section-kicker">ORDER SUMMARY</span><div><span>Subtotal</span><strong>₹{cartTotal}</strong></div><div><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></div><hr /><div className="summary-total"><span>Total</span><strong>₹{total}</strong></div><Link className="btn btn-brand w-100 text-center" to="/checkout">Proceed to checkout <i className="bi bi-arrow-right" /></Link><small>Taxes included · Chilled delivery</small></aside></div>}</main>
}

export default CartPage
