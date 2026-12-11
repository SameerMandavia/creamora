import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../../components/customer/ProductCard'
import { useCommerce } from '../../context/useCommerce'
import { useToast } from '../../context/ToastContext'
import { readStorage, writeStorage } from '../../services/storageService'

const starterReviews = [
  { name: 'Rhea M.', rating: 5, text: 'Silky, balanced and beautifully fragrant. This disappeared far too quickly.' },
  { name: 'Aarav K.', rating: 5, text: 'The flavour feels special without being too sweet. I would order it again.' },
]

function ProductDetailsPage() {
  const { id } = useParams()
  const { products, addToCart, toggleWishlist, wishlist } = useCommerce()
  const { showToast } = useToast()
  const product = products.find((item) => item.id === id) || products[0]
  const [size, setSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const [activeImage, setActiveImage] = useState(0)
  const [reviewForm, setReviewForm] = useState({ name: '', text: '', rating: 5 })
  const [reviewMessage, setReviewMessage] = useState('')
  const storedReviews = readStorage(`creamora_reviews_${product.id}`, starterReviews)
  const [reviews, setReviews] = useState(Array.isArray(storedReviews) ? storedReviews : starterReviews)
  const wished = wishlist.some((item) => item.id === product.id || (item.slug && product.slug && item.slug === product.slug))
  const galleryImages = product.gallery?.length ? product.gallery : [product.image]

  const relatedProducts = useMemo(() => products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4), [products, product])
  const pairedProducts = useMemo(() => products.filter((item) => item.id !== product.id && item.season === product.season).slice(0, 3), [products, product])
  const averageRating = reviews.length ? (reviews.reduce((total, review) => total + review.rating, 0) / reviews.length).toFixed(1) : product.rating

  const emitFlyToCart = (event) => {
    const rect = event?.currentTarget?.getBoundingClientRect()
    window.dispatchEvent(new CustomEvent('creamora:fly-to-cart', { detail: { image: product.image, x: rect?.left || window.innerWidth / 2, y: rect?.top || window.innerHeight / 2 } }))
  }

  const add = (event) => {
    Array.from({ length: quantity }).forEach(() => addToCart(product, size))
    emitFlyToCart(event)
    window.dispatchEvent(new CustomEvent('creamora:celebrate', { detail: { kind: 'scoop', message: `${product.name} added to your bag.` } }))
    showToast(`${product.name} added to your bag.`)
  }

  const addBundle = () => {
    addToCart(product, size)
    pairedProducts.forEach((item) => addToCart(item))
    showToast(`${pairedProducts.length + 1} flavours added to your bag.`)
  }

  const submitReview = (event) => {
    event.preventDefault()
    if (!reviewForm.name.trim() || !reviewForm.text.trim()) {
      setReviewMessage('Please add your name and a short comment.')
      return
    }
    const nextReviews = [{ ...reviewForm, name: reviewForm.name.trim(), text: reviewForm.text.trim(), rating: Number(reviewForm.rating) }, ...reviews]
    setReviews(nextReviews)
    writeStorage(`creamora_reviews_${product.id}`, nextReviews)
    setReviewForm({ name: '', text: '', rating: 5 })
    setReviewMessage('Thank you — your flavour note has been added.')
    showToast('Your review was added.')
  }

  return <main className="product-detail container-fluid px-4 px-lg-5">
    <Link className="back-link" to="/shop"><i className="bi bi-arrow-left" /> Back to shop</Link>
    <div className="detail-layout">
      <div className="detail-gallery">
        <div className="detail-image"><img src={galleryImages[activeImage]} alt={`${product.name} view ${activeImage + 1}`} /></div>
        <div className="detail-thumbnails" aria-label="Product image gallery">{galleryImages.map((image, index) => <button type="button" className={index === activeImage ? 'active' : ''} onClick={() => setActiveImage(index)} key={`${image}-${index}`} aria-label={`Show ${product.name} image ${index + 1}`}><img src={image} alt="" /></button>)}</div>
        {galleryImages.length === 1 && <small className="gallery-note"><i className="bi bi-camera" /> More flavour photography coming soon</small>}
      </div>
      <div className="detail-copy"><span className="section-kicker">{product.category} COLLECTION</span><h1>{product.name}</h1><div className="detail-rating"><span>★★★★★</span> {product.rating} · {reviews.length + 36} reviews</div><p className="detail-price">₹{product.price}</p><p className="detail-description">{product.details}</p><div className="detail-tag-row"><span><i className="bi bi-stars" /> Small-batch churned</span><span><i className="bi bi-snow2" /> Keep frozen</span></div><div className="variant-label">Choose your tub <span>Size</span></div><div className="variant-row">{product.sizes.map((item) => <button type="button" className={size === item ? 'selected' : ''} onClick={() => setSize(item)} key={item}>{item}</button>)}</div><div className="quantity-row"><button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity">+</button></div><div className="detail-actions"><button type="button" className="btn btn-brand" onClick={add}>Add to cart <i className="bi bi-bag" /></button><button type="button" className={`save-button ${wished ? 'is-saved' : ''}`} onClick={() => { toggleWishlist(product); showToast(wished ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`) }}><i className={wished ? 'bi bi-heart-fill' : 'bi bi-heart'} /> {wished ? 'Saved' : 'Save'}</button></div><div className="detail-info"><span><i className="bi bi-flower1" /> Vegetarian</span><span><i className="bi bi-box-seam" /> Chilled delivery</span><span><i className="bi bi-shield-check" /> Packed with care</span></div></div>
    </div>

    <section className="product-reviews"><div className="section-heading"><div><span className="section-kicker">SCOOP CLUB NOTES</span><h2>Kind words, <em>shared.</em></h2></div><div className="review-score"><strong>{averageRating}</strong><span>★★★★★</span><small>{reviews.length + 36} flavour notes</small></div></div><div className="review-layout"><div className="review-list">{reviews.slice(0, 4).map((review, index) => <article className="review-card" key={`${review.name}-${index}`}><div className="review-card-top"><strong>{review.name}</strong><span>{'★'.repeat(Number(review.rating))}</span></div><p>“{review.text}”</p><small>Verified Creamora customer</small></article>)}</div><form className="review-form" onSubmit={submitReview}><span className="section-kicker">LEAVE A NOTE</span><h3>Your scoop story.</h3><label>Name<input value={reviewForm.name} onChange={(event) => setReviewForm({ ...reviewForm, name: event.target.value })} placeholder="Your name" /></label><label>Rating<select value={reviewForm.rating} onChange={(event) => setReviewForm({ ...reviewForm, rating: event.target.value })}><option value="5">5 stars · Loved it</option><option value="4">4 stars · Really good</option><option value="3">3 stars · Nice scoop</option></select></label><label>Your comment<textarea rows="3" value={reviewForm.text} onChange={(event) => setReviewForm({ ...reviewForm, text: event.target.value })} placeholder="Tell us about the flavour" /></label>{reviewMessage && <small className="review-message" role="status">{reviewMessage}</small>}<button className="btn btn-brand" type="submit">Share review <i className="bi bi-arrow-up-right" /></button></form></div></section>

    {relatedProducts.length > 0 && <section className="related-products"><div className="section-heading"><div><span className="section-kicker">YOU MAY ALSO LIKE</span><h2>More from this <em>mood.</em></h2></div><Link className="text-link" to="/shop">View all <i className="bi bi-arrow-right" /></Link></div><div className="product-grid">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}

    {pairedProducts.length > 0 && <section className="bundle-section"><div className="bundle-copy"><span className="section-kicker">FREQUENTLY BOUGHT TOGETHER</span><h2>Make it a <em>little feast.</em></h2><p>Pair this flavour with a few seasonal favourites and make the moment last longer.</p><button className="btn btn-brand" type="button" onClick={addBundle}>Add the pairing <i className="bi bi-bag-plus" /></button></div><div className="bundle-items">{[product, ...pairedProducts].map((item) => <div className="bundle-item" key={item.id}><img src={item.image} alt="" /><span>{item.name}</span><strong>₹{item.price}</strong></div>)}</div></section>}
  </main>
}

export default ProductDetailsPage
