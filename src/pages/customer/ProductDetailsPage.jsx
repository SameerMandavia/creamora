import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../../data/products'
import { useCommerce } from '../../context/useCommerce'

function ProductDetailsPage() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id) || products[0]
  const { addToCart, toggleWishlist, wishlist } = useCommerce()
  const [size, setSize] = useState(product.sizes[0])
  const [quantity, setQuantity] = useState(1)
  const wished = wishlist.some((item) => item.id === product.id)
  const add = () => Array.from({ length: quantity }).forEach(() => addToCart(product, size))
  return <main className="product-detail container-fluid px-4 px-lg-5"><Link className="back-link" to="/shop"><i className="bi bi-arrow-left" /> Back to shop</Link><div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} /></div><div className="detail-copy"><span className="section-kicker">{product.category} COLLECTION</span><h1>{product.name}</h1><div className="detail-rating"><span>★★★★★</span> {product.rating} · 38 reviews</div><p className="detail-price">₹{product.price}</p><p className="detail-description">{product.details}</p><div className="variant-label">Choose your tub <span>Size</span></div><div className="variant-row">{product.sizes.map((item) => <button type="button" className={size === item ? 'selected' : ''} onClick={() => setSize(item)} key={item}>{item}</button>)}</div><div className="quantity-row"><button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button type="button" onClick={() => setQuantity(quantity + 1)}>+</button></div><div className="detail-actions"><button type="button" className="btn btn-brand" onClick={add}>Add to cart <i className="bi bi-bag" /></button><button type="button" className="save-button" onClick={() => toggleWishlist(product)}><i className={wished ? 'bi bi-heart-fill' : 'bi bi-heart'} /> {wished ? 'Saved' : 'Save'}</button></div><div className="detail-info"><span><i className="bi bi-snow2" /> Keep frozen</span><span><i className="bi bi-flower1" /> Vegetarian</span><span><i className="bi bi-box-seam" /> Chilled delivery</span></div></div></div></main>
}

export default ProductDetailsPage
