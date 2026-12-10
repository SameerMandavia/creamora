import { Link } from 'react-router-dom'
import { useCommerce } from '../../context/useCommerce'

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useCommerce()
  const isWishlisted = wishlist.some((item) => item.id === product.id)
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="product-wishlist" type="button" onClick={() => toggleWishlist(product)} aria-label={`${isWishlisted ? 'Remove' : 'Add'} ${product.name} ${isWishlisted ? 'from' : 'to'} wishlist`}><i className={isWishlisted ? 'bi bi-heart-fill' : 'bi bi-heart'} /></button>
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} className="product-image" /></Link>
      </div>
      <div className="product-card-body">
        <div className="product-rating"><span>★★★★★</span> <small>{product.rating}</small></div>
        <h3><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <div className="product-card-footer"><strong>₹{product.price}</strong><button type="button" className="add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}><i className="bi bi-plus-lg" /></button></div>
      </div>
    </article>
  )
}

export default ProductCard
