import { Link } from 'react-router-dom'

function CheckoutProgress() {
  return <nav className="checkout-progress" aria-label="Checkout progress">
    <Link to="/cart" className="checkout-progress-step is-complete"><span>01</span><strong>Your bag</strong></Link>
    <span className="checkout-progress-line" aria-hidden="true" />
    <span className="checkout-progress-step is-current" aria-current="step"><span>02</span><strong>Details</strong></span>
    <span className="checkout-progress-line" aria-hidden="true" />
    <span className="checkout-progress-step"><span>03</span><strong>Payment</strong></span>
    <span className="checkout-progress-line" aria-hidden="true" />
    <span className="checkout-progress-step"><span>04</span><strong>Confirmation</strong></span>
  </nav>
}

export default CheckoutProgress
