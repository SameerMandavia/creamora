import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useCommerce } from '../../context/useCommerce'
import { useToast } from '../../context/ToastContext'

function ProductCard({ product, priority = false }) {
  const { addToCart, toggleWishlist, wishlist } = useCommerce()
  const { showToast } = useToast()
  const [quickView, setQuickView] = useState(false)
  const [wishlistBurst, setWishlistBurst] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const closeButtonRef = useRef(null)
  const modalRef = useRef(null)
  const triggerRef = useRef(null)
  const wasOpenRef = useRef(false)

  const isWishlisted = wishlist.some((item) => (
    item.id === product.id || (item.slug && product.slug && item.slug === product.slug)
  ))
  const productPath = product.id || product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  useEffect(() => {
    if (!quickView) {
      if (wasOpenRef.current) triggerRef.current?.focus({ preventScroll: true })
      return undefined
    }

    wasOpenRef.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus({ preventScroll: true })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setQuickView(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = modalRef.current?.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [quickView])

  const handleWishlist = () => {
    toggleWishlist(product)
    setWishlistBurst(true)
    window.setTimeout(() => setWishlistBurst(false), 500)
    window.dispatchEvent(new CustomEvent('creamora:celebrate', { detail: { kind: 'wishlist', message: isWishlisted ? 'Removed from your wishlist.' : 'Saved to your wishlist.' } }))
    showToast(isWishlisted ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`)
  }

  const emitFlyToCart = (event) => {
    const rect = event?.currentTarget?.getBoundingClientRect()
    window.dispatchEvent(new CustomEvent('creamora:fly-to-cart', { detail: { image: product.image, x: rect?.left || window.innerWidth / 2, y: rect?.top || window.innerHeight / 2 } }))
  }

  const handleAdd = (event) => {
    addToCart(product)
    emitFlyToCart(event)
    window.dispatchEvent(new CustomEvent('creamora:celebrate', { detail: { kind: 'scoop', message: `${product.name} added to your bag.` } }))
    showToast(`${product.name} added to your bag.`)
  }

  const closeQuickView = () => setQuickView(false)

  return <>
    <article className={`product-card ${product.category?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || ''}`}>
      <div className="product-image-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={`product-wishlist ${wishlistBurst ? 'wishlist-burst' : ''}`}
          type="button"
          onClick={handleWishlist}
          aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}
        >
          <i className={isWishlisted ? 'bi bi-heart-fill' : 'bi bi-heart'} />
        </button>
        <button
          ref={triggerRef}
          className="product-quick-view"
          type="button"
          onMouseDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            setQuickView(true)
          }}
          aria-haspopup="dialog"
          aria-expanded={quickView}
        >
          Quick view
        </button>
        <Link to={`/product/${productPath}`} aria-label={`View ${product.name}`}>
          <img
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            src={product.image}
            alt={product.name}
            className={`product-image ${imageLoaded ? 'is-loaded' : ''}`}
            width="640"
            height="640"
            onLoad={() => setImageLoaded(true)}
          />
        </Link>
      </div>

      <div className="product-card-body">
        <div className="product-rating"><span>★★★★★</span> <small>{product.rating}</small></div>
        <div className="product-card-tags"><span className="flavour-tag"><i className="bi bi-flower1" /> {product.category || 'Signature'}</span>{product.season && <span className="season-tag">{product.season}</span>}<span className={`stock-tag ${(product.stock ?? 24) < 10 ? 'low-stock' : ''}`}><i className="bi bi-check2-circle" /> {(product.stock ?? 24) < 10 ? 'Few left' : 'In stock'}</span></div>
        <h3><Link to={`/product/${productPath}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <div className="product-card-footer">
          <strong>₹{product.price}</strong>
          <button type="button" className="add-button" onClick={handleAdd} aria-label={`Add ${product.name} to cart`}>
            <i className="bi bi-plus-lg" />
          </button>
        </div>
      </div>
    </article>

    {quickView && createPortal(<div
      className="quick-view-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeQuickView()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeQuickView()
      }}
    >
      <section
        className="quick-view-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view for ${product.name}`}
        tabIndex="-1"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button ref={closeButtonRef} className="quick-view-close" type="button" onClick={closeQuickView} aria-label="Close quick view">
          <i className="bi bi-x-lg" />
        </button>
        <div className="quick-view-image-wrap">
          <img loading="eager" src={product.image} alt={product.name} />
        </div>
        <div className="quick-view-content">
          <span className="section-kicker">{product.category || 'ICE CREAM'} COLLECTION</span>
          <h2>{product.name}</h2>
          <p>{product.details || product.description}</p>
          <strong className="quick-view-price">₹{product.price}</strong>
          <div className="quick-view-actions">
            <button type="button" className="btn btn-brand" onClick={(event) => { handleAdd(event); closeQuickView() }}>
              Add to bag <i className="bi bi-bag" />
            </button>
            <Link className="quick-view-details" to={`/product/${productPath}`} onClick={closeQuickView}>
              View details <i className="bi bi-arrow-up-right" />
            </Link>
          </div>
        </div>
      </section>
    </div>, document.body)}
  </>
}

export default ProductCard
