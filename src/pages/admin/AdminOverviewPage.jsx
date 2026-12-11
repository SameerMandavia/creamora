import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCommerce } from '../../context/useCommerce'

function AdminOverviewPage() {
  const { orders, products } = useCommerce()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setLoading(false))
    return () => window.cancelAnimationFrame(frame)
  }, [])
  const revenue = orders.reduce((sum, order) => sum + order.total, 0)
  const stats = [['Total revenue', '₹' + revenue.toLocaleString(), 'bi-graph-up-arrow', 'gold'], ['Total orders', orders.length, 'bi-bag-check', 'pink'], ['Total products', products.length, 'bi-box-seam', 'green'], ['Low stock', '02', 'bi-exclamation-circle', 'lavender']]
  const exportReport = () => {
    const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
    const rows = [['Order ID', 'Date', 'Customer', 'Email', 'Status', 'Payment', 'Subtotal', 'Discount', 'Delivery', 'Total'], ...orders.map((order) => [order.id, new Date(order.date).toLocaleString(), order.customer?.name, order.customer?.email, order.status, order.paymentMethod, order.subtotal, order.discount, order.delivery, order.total])]
    const csv = rows.map((row) => row.map(escape).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `creamora-report-${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }
  if (loading) return <AdminDashboardSkeleton />
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">TUESDAY, 10 DECEMBER 2026</span><h1>Good morning, <em>Admin.</em></h1><p>Here’s what’s happening with your little world of sweetness.</p></div><button className="admin-primary-button" type="button" onClick={exportReport}><i className="bi bi-download" /> Export report</button></div><div className="admin-stat-grid">{stats.map(([label, value, icon, tone]) => <div className={'admin-stat-card ' + tone} key={label}><div><span>{label}</span><strong>{value}</strong><small><i className="bi bi-arrow-up-right" /> 12.8% vs last month</small></div><i className={'stat-icon bi ' + icon} /></div>)}</div><div className="admin-dashboard-grid"><section className="admin-panel revenue-panel"><div className="panel-heading"><div><span className="admin-eyebrow">REVENUE OVERVIEW</span><h2>Sales performance</h2></div><label className="admin-select-wrap"><span>Range</span><select aria-label="Revenue range"><option>Last 7 days</option><option>Last 30 days</option></select></label></div><div className="fake-chart"><div className="chart-y"><span>₹40k</span><span>₹30k</span><span>₹20k</span><span>₹10k</span><span>₹0</span></div><div className="chart-area"><svg className="chart-line" viewBox="0 0 700 180" preserveAspectRatio="none" role="img" aria-label="Revenue trend rising through the week"><polyline points="0,130 116,95 233,120 350,55 466,78 583,35 700,15" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg><div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div><div className="chart-x"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div></div></section><section className="admin-panel status-panel"><div className="panel-heading"><div><span className="admin-eyebrow">ORDER STATUS</span><h2>At a glance</h2></div></div><div className="donut-chart"><div><strong>{orders.length}</strong><small>orders</small></div></div><div className="status-legend"><span><i className="confirmed" /> Delivered <b>64%</b></span><span><i className="processing" /> Processing <b>24%</b></span><span><i className="pending" /> Pending <b>12%</b></span></div></section></div><section className="admin-panel recent-panel"><div className="panel-heading"><div><span className="admin-eyebrow">LIVE ACTIVITY</span><h2>Recent orders</h2></div><Link to="/admin/orders" className="admin-text-link">View all <i className="bi bi-arrow-right" /></Link></div>{orders.length ? <div className="admin-table"><div className="admin-table-head"><span>Order</span><span>Customer</span><span>Date</span><span>Status</span><span>Total</span></div>{orders.slice(0, 4).map((order) => <div className="admin-table-row" key={order.id}><strong>{order.id}</strong><span>{order.customer.name}</span><span>{new Date(order.date).toLocaleDateString()}</span><span className="table-status">{order.status}</span><strong>₹{order.total}</strong></div>)}</div> : <div className="admin-empty"><i className="bi bi-receipt" /><p>No orders yet. They’ll appear here after checkout.</p></div>}</section></div>
}

function AdminDashboardSkeleton() {
  return <div className="admin-overview admin-loading-state"><div className="admin-page-heading"><div><span className="admin-skeleton admin-skeleton-kicker" /><span className="admin-skeleton admin-skeleton-title" /><span className="admin-skeleton admin-skeleton-copy" /></div><span className="admin-skeleton admin-skeleton-button" /></div><div className="admin-stat-grid">{[1, 2, 3, 4].map((item) => <span className="admin-skeleton admin-skeleton-stat" key={item} />)}</div><div className="admin-dashboard-grid"><span className="admin-skeleton admin-skeleton-panel" /><span className="admin-skeleton admin-skeleton-panel" /></div><span className="admin-skeleton admin-skeleton-table" /></div>
}

export default AdminOverviewPage
