import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCommerce } from '../../context/useCommerce'
import { readStorage } from '../../services/storageService'
import CheckoutProgress from '../../components/customer/CheckoutProgress'

const initialForm = { name: '', email: '', phone: '', address: '', city: '', state: '', postalCode: '', instructions: '', payment: 'Cash on Delivery' }

function CheckoutPage() {
  const { cart, cartTotal, placeOrder } = useCommerce()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponMessage, setCouponMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [isPlacing, setIsPlacing] = useState(false)
  const couponCodes = Object.fromEntries(readStorage('creamora_coupons', [{ code: 'WELCOME10', discount: 10 }, { code: 'CREAMORA15', discount: 15 }, { code: 'SWEET20', discount: 20 }]).filter((item) => item.active !== false).map((item) => [item.code, item.discount]))
  const settings = { ...readStorage('creamora_settings', { delivery: 0, minimum: 0 }), minimum: 0 }
  const subtotal = useMemo(() => cartTotal, [cartTotal])

  if (!cart.length && !isPlacing) return <Navigate to="/cart" replace />

  const update = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    if (errors[name] || errors.form) setErrors((current) => ({ ...current, [name]: undefined, form: undefined }))
  }

  const applyCoupon = () => {
    const percent = couponCodes[coupon.trim().toUpperCase()]
    if (!percent) {
      setDiscount(0)
      setCouponMessage('That code is not valid yet.')
      return
    }
    setDiscount(Math.round(subtotal * percent / 100))
    setCouponMessage(`${percent}% off applied.`)
  }

  const submit = (event) => {
    event.preventDefault()
    const required = ['name', 'email', 'phone', 'address', 'city', 'state', 'postalCode']
    const nextErrors = Object.fromEntries(required.filter((field) => !form[field].trim()).map((field) => [field, 'Required']))
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email'
    if (subtotal < Number(settings.minimum || 0)) nextErrors.form = `Minimum order value is ₹${settings.minimum}.`
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setIsPlacing(true)
    const order = placeOrder(form, form.payment, discount, settings.delivery)
    navigate(`/order-confirmation/${order.id}`)
  }

  return <main className="checkout-page container-fluid px-4 px-lg-5">
    <CheckoutProgress />
    <div className="page-title"><div><span className="section-kicker">THE LAST LITTLE STEP</span><h1>Make it <em>yours.</em></h1></div><Link className="back-link" to="/cart"><i className="bi bi-arrow-left" /> Return to bag</Link></div>
    {errors.form && <div className="checkout-form-error" role="alert"><i className="bi bi-exclamation-circle" /> {errors.form}</div>}
    <form className="checkout-layout" onSubmit={submit} noValidate>
      <div className="checkout-form">
        <section className="checkout-section"><h2>1. Your details</h2><div className="form-grid"><Field name="name" label="Full name" value={form.name} update={update} error={errors.name} /><Field name="email" label="Email address" type="email" value={form.email} update={update} error={errors.email} /><Field name="phone" label="Phone number" value={form.phone} update={update} error={errors.phone} /></div></section>
        <section className="checkout-section"><h2>2. Delivery details</h2><div className="form-grid"><Field name="address" label="Address" value={form.address} update={update} error={errors.address} wide /><Field name="city" label="City" value={form.city} update={update} error={errors.city} /><Field name="state" label="State" value={form.state} update={update} error={errors.state} /><Field name="postalCode" label="Postal code" value={form.postalCode} update={update} error={errors.postalCode} /><Field name="instructions" label="Delivery instructions (optional)" value={form.instructions} update={update} error={errors.instructions} wide /></div></section>
        <section className="checkout-section"><h2>3. Payment</h2><div className="payment-options">{['Cash on Delivery', 'UPI Demo', 'Card Payment Demo'].map((method) => <label className={form.payment === method ? 'payment-option selected' : 'payment-option'} key={method}><input type="radio" name="payment" value={method} checked={form.payment === method} onChange={update} /><span><i className={method === 'Cash on Delivery' ? 'bi bi-cash-stack' : method === 'UPI Demo' ? 'bi bi-phone' : 'bi bi-credit-card'} />{method}</span></label>)}</div></section>
      </div>
      <aside className="checkout-summary cart-summary"><span className="section-kicker">ORDER SUMMARY</span>{cart.map((item) => <div className="checkout-item" key={item.key}><span>{item.name} <small>× {item.quantity}</small></span><strong>₹{item.price * item.quantity}</strong></div>)}<div><span>Subtotal</span><strong>₹{subtotal}</strong></div><div><span>Discount</span><strong>− ₹{discount}</strong></div><div><span>Delivery</span><strong>₹{settings.delivery}</strong></div><hr /><div className="summary-total"><span>Total</span><strong>₹{subtotal - discount + Number(settings.delivery)}</strong></div><div className="coupon-field"><input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon code" aria-label="Coupon code" /><button type="button" onClick={applyCoupon}>Apply</button></div>{couponMessage && <small className="coupon-message" role="status">{couponMessage}</small>}<button className="btn btn-brand w-100 text-center" type="submit" disabled={isPlacing}>{isPlacing ? 'Placing your order…' : 'Place order'} <i className="bi bi-arrow-right" /></button><small>Taxes included · Chilled delivery</small><div className="checkout-trust" aria-label="Checkout assurances"><span><i className="bi bi-snow2" /> Chilled delivery</span><span><i className="bi bi-shield-check" /> Secure checkout</span><span><i className="bi bi-heart" /> Packed with care</span></div></aside>
    </form>
  </main>
}

function Field({ name, label, type = 'text', value, update, error, wide }) {
  return <label className={wide ? 'form-field wide' : 'form-field'}>{label}<input name={name} type={type} value={value} onChange={update} aria-invalid={Boolean(error)} />{error && <small>{error}</small>}</label>
}

export default CheckoutPage
