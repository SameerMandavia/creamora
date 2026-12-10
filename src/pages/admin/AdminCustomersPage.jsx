import { useCommerce } from '../../context/useCommerce'

function AdminCustomersPage() {
  const { orders } = useCommerce()
  const customers = [...new Map(orders.map((order) => [order.customer.email, order.customer])).values()]
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">CUSTOMER RELATIONSHIPS</span><h1>People who <em>scoop.</em></h1><p>Customers are created automatically from completed checkout.</p></div></div><div className="admin-panel"><div className="admin-table customer-table"><div className="admin-table-head"><span>Customer</span><span>Email</span><span>Phone</span><span>Orders</span><span>Status</span></div>{customers.length ? customers.map((customer) => <div className="admin-table-row" key={customer.email}><strong>{customer.name}</strong><span>{customer.email}</span><span>{customer.phone}</span><span>{orders.filter((order) => order.customer.email === customer.email).length}</span><span className="table-status">Active</span></div>) : <div className="admin-empty"><i className="bi bi-people" /><p>Customers will appear here after their first order.</p></div>}</div></div></div>
}

export default AdminCustomersPage
