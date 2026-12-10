import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCommerce } from '../../context/useCommerce'
import { useToast } from '../../context/ToastContext'

function ProductCard({ product, priority = false }) {
  const { addToCart, toggleWishlist, wishlist } = useCommerce()
  const { showToast } = useToast()
  const [quickView, setQuickView] = useState(false)
  const isWishlisted = wishlist.some((item) => item.id === product.id || item.slug === product.slug)
  const productPath = product.id || product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const handleWishlist = () => { toggleWishlist(product); showToast(isWishlisted ? `${product.name} removed from wishlist.` : `${product.name} saved to wishlist.`) }
  const handleAdd = () => { addToCart(product); showToast(`${product.name} added to your bag.`) }
  return <>
    <article className="product-card"><div className="product-image-wrap">{product.badge && <span className="product-badge">{product.badge}</span>}<button className="product-wishlist" type="button" onClick={handleWishlist} aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}><i className={isWishlisted ? 'bi bi-heart-fill' : 'bi bi-heart'} /></button><button className="product-quick-view" type="button" onClick={() => setQuickView(true)}>Quick view</button><Link to={`/product/${productPath}`} aria-label={`View ${product.name}`}><img loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} src={product.image} alt={product.name} className="product-image" width="640" height="640" /></Link></div><div className="product-card-body"><div className="product-rating"><span>★★★★★</span> <small>{product.rating}</small></div><h3><Link to={`/product/${productPath}`}>{product.name}</Link></h3><p>{product.description}</p><div className="product-card-footer"><strong>₹{product.price}</strong><button type="button" className="add-button" onClick={handleAdd} aria-label={`Add ${product.name} to cart`}><i className="bi bi-plus-lg" /></button></div></div></article>
    {quickView && <div className="quick-view-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuickView(false) }}><section className="quick-view-modal" role="dialog" aria-modal="true" aria-label={`Quick view for ${product.name}`}><button className="quick-view-close" type="button" onClick={() => setQuickView(false)} aria-label="Close quick view"><i className="bi bi-x-lg" /></button><img loading="lazy" src={product.image} alt={product.name} /><div><span className="section-kicker">{product.category} COLLECTION</span><h2>{product.name}</h2><p>{product.details || product.description}</p><strong className="quick-view-price">₹{product.price}</strong><button type="button" className="btn btn-brand" onClick={() => { handleAdd(); setQuickView(false) }}>Add to bag <i className="bi bi-bag" /></button></div></section></div>}
  </>
}

export default ProductCard
