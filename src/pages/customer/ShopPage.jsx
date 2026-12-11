import { useMemo, useState } from 'react'
import ProductCard from '../../components/customer/ProductCard'
import Pagination from '../../components/common/Pagination'
import { useCommerce } from '../../context/useCommerce'

const sortOptions = [{ value: 'featured', label: 'Featured' }, { value: 'price-low', label: 'Price: Low to high' }, { value: 'price-high', label: 'Price: High to low' }]

function SortMenu({ value, onChange }) {
  const [open, setOpen] = useState(false)
  const selected = sortOptions.find((item) => item.value === value) || sortOptions[0]
  return <div className="sort-menu"><button type="button" className="sort-menu-trigger" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}><span><small>Sort by</small>{selected.label}</span><i className={open ? 'bi bi-chevron-up' : 'bi bi-chevron-down'} /></button>{open && <div className="sort-menu-list" role="listbox" aria-label="Sort products">{sortOptions.map((item) => <button type="button" role="option" aria-selected={item.value === value} className={item.value === value ? 'selected' : ''} onClick={() => { onChange(item.value); setOpen(false) }} key={item.value}>{item.label}{item.value === value && <i className="bi bi-check2" />}</button>)}</div>}</div>
}

function ShopPage() {
  const { products } = useCommerce()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [season, setSeason] = useState('All')
  const [page, setPage] = useState(1)
  const [sort, setSort] = useState('featured')
  const filtered = useMemo(() => {
    const next = products.filter((product) => (category === 'All' || product.category === category) && (season === 'All' || product.season === season) && product.name.toLowerCase().includes(query.toLowerCase()))
    return [...next].sort((a, b) => sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : b.rating - a.rating)
  }, [category, products, query, season, sort])
  const pageSize = 12
  const pageCount = Math.ceil(filtered.length / pageSize)
  const visibleProducts = filtered.slice((page - 1) * pageSize, page * pageSize)
  const resetAndSet = (setter) => (value) => { setPage(1); setter(value) }
  return <main className={`shop-page container-fluid px-4 px-lg-5 shop-season-${season.toLowerCase()}`}><div className="shop-heading"><div><span className="section-kicker">THE CREAMORA SHOP</span><h1>Find your <em>happy</em> place.</h1><p>Handcrafted tubs, made for slow afternoons and second scoops.</p></div><span className="shop-count">{filtered.length} flavours</span></div><div className="shop-toolbar"><div className="search-field"><i className="bi bi-search" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1) }} placeholder="Search flavours..." aria-label="Search flavours" /></div><div className="filter-pills">{['All', 'Classics', 'Chocolate', 'Premium', 'Fruit', 'Indulgent', 'Nature’s Harvest', 'Texture & Crunch'].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => resetAndSet(setCategory)(item)} type="button">{item}</button>)}</div><div className="filter-pills season-pills">{['All', 'Spring', 'Summer', 'Monsoon', 'Autumn', 'Winter', 'Festive'].map((item) => <button key={item} className={season === item ? 'active' : ''} onClick={() => resetAndSet(setSeason)(item)} type="button">{item}</button>)}</div><SortMenu value={sort} onChange={(value) => { setSort(value); setPage(1) }} /></div><div className="product-grid shop-grid">{visibleProducts.map((product) => <ProductCard key={`${product.id}-${category}-${season}-${query}-${sort}-${page}`} product={product} />)}</div>{filtered.length === 0 && <div className="empty-state"><i className="bi bi-search" /><h2>No flavours found.</h2><p>Try a different search or category.</p></div>}<Pagination page={page} pageCount={pageCount} onChange={setPage} /></main>
}

export default ShopPage
