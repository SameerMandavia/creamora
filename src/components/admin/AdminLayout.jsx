import { NavLink, Outlet, Navigate, useNavigate } from 'react-router-dom'
import { readStorage } from '../../services/storageService'

const links = [
  ['Dashboard', '/admin', 'grid-1x2'],
  ['Products', '/admin/products', 'box-seam'],
  ['Categories', '/admin/categories', 'layers'],
  ['Orders', '/admin/orders', 'receipt'],
  ['Customers', '/admin/customers', 'people'],
  ['Inventory', '/admin/inventory', 'archive'],
  ['Coupons', '/admin/coupons', 'ticket-perforated'],
  ['Reviews', '/admin/reviews', 'chat-square-quote'],
  ['Reports', '/admin/reports', 'bar-chart'],
  ['Settings', '/admin/settings', 'gear'],
]

function AdminLayout() {
  const adminAuth = readStorage('creamora_admin_auth', null)
  const navigate = useNavigate()
  if (!adminAuth) return <Navigate to="/admin/login" replace />
  const logout = () => { window.localStorage.removeItem('creamora_admin_auth'); navigate('/admin/login') }
  return <div className="admin-shell"><aside className="admin-sidebar"><div className="admin-brand"><span>CREAMORA</span><small>ADMIN STUDIO</small></div><nav>{links.map(([label, to, icon]) => <NavLink end={to === '/admin'} className={({ isActive }) => isActive ? 'active' : ''} to={to} key={label}><i className={`bi bi-${icon}`} />{label}</NavLink>)}<button className="admin-logout" type="button" onClick={logout}><i className="bi bi-box-arrow-left" />Logout</button></nav><div className="admin-sidebar-footer"><span>Every scoop,<br /><em>pure indulgence.</em></span><small>v1.0 · LOCAL MODE</small></div></aside><div className="admin-main"><header className="admin-topbar"><div className="admin-breadcrumb">CREAMORA <i className="bi bi-chevron-right" /> ADMIN STUDIO</div><div className="admin-top-actions"><button type="button" aria-label="Search"><i className="bi bi-search" /></button><button type="button" aria-label="Notifications"><i className="bi bi-bell" /><span /></button><div className="admin-avatar">A</div><div className="admin-user"><strong>Admin</strong><small>Store manager</small></div></div></header><div className="admin-content"><Outlet /></div></div></div>
}

export default AdminLayout
