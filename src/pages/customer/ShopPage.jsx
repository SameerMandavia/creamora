import { useMemo, useState } from 'react'
import ProductCard from '../../components/customer/ProductCard'
import { useCommerce } from '../../context/useCommerce'

function ShopPage() {
  const { products } = useCommerce()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const filtered = useMemo(() => {
    const next = products.filter((product) => (category === 'All' || product.category === category) && product.name.toLowerCase().includes(query.toLowerCase()))
    return [...next].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : b.rating - a.rating)
  }, [category, products, query, sort])
  return <main className="shop-page container-fluid px-4 px-lg-5"><div className="shop-heading"><div><span className="section-kicker">THE CREAMORA SHOP</span><h1>Find your <em>happy</em> place.</h1><p>Handcrafted tubs, made for slow afternoons and second scoops.</p></div><span className="shop-count">{filtered.length} flavours</span></div><div className="shop-toolbar"><div className="search-field"><i className="bi bi-search" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search flavours..." aria-label="Search flavours" /></div><div className="filter-pills">{['All', 'Classics', 'Chocolate', 'Premium', 'Fruit'].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)} type="button">{item}</button>)}</div><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select></div><div className="product-grid shop-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div>{filtered.length === 0 && <div className="empty-state"><i className="bi bi-search" /><h2>No flavours found.</h2><p>Try a different search or category.</p></div>}</main>
}

export default ShopPage
