import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className="product-wishlist" type="button" aria-label={`Add ${product.name} to wishlist`}><i className="bi bi-heart" /></button>
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} className="product-image" /></Link>
      </div>
      <div className="product-card-body">
        <div className="product-rating"><span>★★★★★</span> <small>{product.rating}</small></div>
        <h3><Link to={`/product/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.description}</p>
        <div className="product-card-footer"><strong>₹{product.price}</strong><button type="button" className="add-button" aria-label={`Add ${product.name} to cart`}><i className="bi bi-plus-lg" /></button></div>
      </div>
    </article>
  )
}

export default ProductCard
