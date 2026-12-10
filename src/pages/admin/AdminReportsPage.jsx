import { useCommerce } from '../../context/useCommerce'

function AdminReportsPage() {
  const { orders, products } = useCommerce()
  const revenue = orders.reduce((sum, order) => sum + order.total, 0)
  const units = orders.reduce((sum, order) => sum + order.items.reduce((lineSum, item) => lineSum + item.quantity, 0), 0)
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">INSIGHTS & ANALYTICS</span><h1>Reports that <em>matter.</em></h1><p>A clear view of the little things adding up.</p></div><button className="admin-primary-button" type="button"><i className="bi bi-download" /> Download CSV</button></div><div className="report-grid"><div className="report-card report-gold"><span>Total sales</span><strong>₹{revenue.toLocaleString()}</strong><small>All-time recorded revenue</small></div><div className="report-card report-pink"><span>Units sold</span><strong>{units}</strong><small>Across {orders.length} orders</small></div><div className="report-card report-green"><span>Active products</span><strong>{products.length}</strong><small>Catalog size today</small></div></div><section className="admin-panel report-panel"><div className="panel-heading"><div><span className="admin-eyebrow">PRODUCT PERFORMANCE</span><h2>Bestselling products</h2></div><select aria-label="Report range"><option>This month</option><option>Last 90 days</option></select></div>{products.map((product, index) => <div className="report-product" key={product.id}><span className="report-rank">0{index + 1}</span><img src={product.image} alt="" /><div><strong>{product.name}</strong><small>{product.category} collection</small></div><div className="report-bar"><i style={{ width: (100 - index * 17) + '%' }} /></div><b>{Math.max(0, 48 - index * 9)} sold</b></div>)}</section></div>
}

export default AdminReportsPage
