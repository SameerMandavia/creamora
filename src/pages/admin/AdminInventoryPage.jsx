import { useCommerce } from '../../context/useCommerce'

function AdminInventoryPage() {
  const { products } = useCommerce()
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">STOCK CONTROL</span><h1>Inventory <em>watch.</em></h1><p>Know what’s ready for the next scoop.</p></div></div><div className="admin-panel"><div className="admin-table inventory-table"><div className="admin-table-head"><span>Product</span><span>SKU</span><span>Available stock</span><span>Stock status</span><span>Reorder level</span></div>{products.map((product) => { const stock = product.stock ?? 24; const status = stock === 0 ? 'Out of stock' : stock < 10 ? 'Low stock' : 'In stock'; return <div className="admin-table-row" key={product.id}><div className="admin-product-name"><img src={product.image} alt="" /><strong>{product.name}</strong></div><span>CR-{product.id.slice(0, 4).toUpperCase()}</span><strong>{stock} units</strong><span className={'inventory-status ' + status.replaceAll(' ', '-').toLowerCase()}>{status}</span><span>10 units</span></div>})}</div></div></div>
}

export default AdminInventoryPage
