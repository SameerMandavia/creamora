import { useState } from 'react'
import { useCommerce } from '../../context/useCommerce'
import { useToast } from '../../context/ToastContext'

const statuses = ['Pending', 'Confirmed', 'Processing', 'Out for Delivery', 'Delivered', 'Cancelled']

function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useCommerce()
  const { showToast } = useToast()
  const [selected, setSelected] = useState('All')
  const filtered = selected === 'All' ? orders : orders.filter((order) => order.status === selected)
  const changeStatus = (order, status) => { updateOrderStatus(order.id, status); showToast(`${order.id} moved to ${status}.`) }
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">FULFILMENT CENTRE</span><h1>Customer <em>orders.</em></h1><p>Keep every little luxury moving smoothly.</p></div><span className="shop-count">{orders.length} total orders</span></div><div className="admin-order-filters">{['All', ...statuses].map((status) => <button className={selected === status ? 'active' : ''} key={status} type="button" onClick={() => setSelected(status)}>{status}</button>)}</div><div className="admin-panel"><div className="admin-table admin-orders-table"><div className="admin-table-head"><span>Order</span><span>Customer</span><span>Date</span><span>Total</span><span>Status</span></div>{filtered.length ? filtered.map((order) => <div className="admin-table-row" key={order.id}><strong>{order.id}</strong><span>{order.customer.name}<small>{order.customer.email}</small></span><span>{new Date(order.date).toLocaleDateString()}</span><strong>₹{order.total}</strong><select value={order.status} onChange={(event) => changeStatus(order, event.target.value)} aria-label={'Update ' + order.id + ' status'}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></div>) : <div className="admin-empty"><i className="bi bi-receipt" /><p>No orders in this status yet.</p></div>}</div></div></div>
}

export default AdminOrdersPage
