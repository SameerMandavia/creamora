import { Link } from 'react-router-dom'
import { useCommerce } from '../../context/useCommerce'
import ProductCard from '../../components/customer/ProductCard'

function WishlistPage() {
  const { wishlist } = useCommerce()
  return <main className="wishlist-page container-fluid px-4 px-lg-5"><div className="page-title"><span className="section-kicker">YOUR SAVED SCOOPS</span><h1>A little list of <em>lovely.</em></h1></div>{wishlist.length ? <div className="product-grid">{wishlist.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><div className="empty-illustration empty-illustration-wishlist" aria-hidden="true"><span /><span /><span /><i className="bi bi-heart-fill" /></div><h2>Nothing saved yet.</h2><p>Tap the heart on a flavour you love.</p><Link className="btn btn-brand" to="/shop">Browse the shop <i className="bi bi-arrow-right" /></Link></div>}</main>
}

export default WishlistPage
