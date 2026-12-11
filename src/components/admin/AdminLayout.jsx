import { NavLink, Outlet, Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { readStorage } from "../../services/storageService";

const links = [
  ["Dashboard", "/admin", "grid-1x2"],
  ["Products", "/admin/products", "box-seam"],
  ["Categories", "/admin/categories", "layers"],
  ["Orders", "/admin/orders", "receipt"],
  ["Customers", "/admin/customers", "people"],
  ["Inventory", "/admin/inventory", "archive"],
  ["Coupons", "/admin/coupons", "ticket-perforated"],
  ["Reviews", "/admin/reviews", "chat-square-quote"],
  ["Reports", "/admin/reports", "bar-chart"],
  ["Settings", "/admin/settings", "gear"],
];

function AdminLayout() {
  const adminAuth = readStorage("creamora_admin_auth", null);
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [query, setQuery] = useState("");
  if (!adminAuth) return <Navigate to="/admin/login" replace />;
  const logout = () => {
    window.localStorage.removeItem("creamora_admin_auth");
    navigate("/admin/login");
  };
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span>CREAMORA</span>
          <small>ADMIN STUDIO</small>
        </div>
        <nav>
          {links.map(([label, to, icon]) => (
            <NavLink
              end={to === "/admin"}
              className={({ isActive }) => (isActive ? "active" : "")}
              to={to}
              key={label}
            >
              <i className={`bi bi-${icon}`} />
              {label}
            </NavLink>
          ))}
          <button className="admin-logout" type="button" onClick={logout}>
            <i className="bi bi-box-arrow-left" />
            Logout
          </button>
        </nav>
        <div className="admin-sidebar-footer">
          <span>
            Every scoop,
            <br />
            <em>pure indulgence.</em>
          </span>
          <small>v1.0 · LOCAL MODE</small>
        </div>
      </aside>
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-breadcrumb">
            CREAMORA <i className="bi bi-chevron-right" /> ADMIN STUDIO
          </div>
          <div className="admin-top-actions">
            <div className="admin-top-action">
              <button
                type="button"
                aria-label="Search"
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen(!searchOpen);
                  setNotificationsOpen(false);
                }}
              >
                <i className="bi bi-search" />
              </button>
              {searchOpen && (
                <form
                  className="admin-top-popover admin-search-popover"
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (query.trim())
                      navigate(
                        `/admin/products?search=${encodeURIComponent(query.trim())}`,
                      );
                  }}
                >
                  <input
                    autoFocus
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search products..."
                    aria-label="Search products"
                  />
                  <button type="submit" aria-label="Submit search">
                    <i className="bi bi-arrow-right" />
                  </button>
                </form>
              )}
            </div>
            <div className="admin-top-action">
              <button
                type="button"
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setSearchOpen(false);
                }}
              >
                <i className="bi bi-bell" />
                <span />
              </button>
              {notificationsOpen && (
                <div className="admin-top-popover admin-notification-popover">
                  <strong>Notifications</strong>
                  <p>No new notifications.</p>
                </div>
              )}
            </div>
            <div className="admin-avatar">A</div>
            <div className="admin-user">
              <strong>Admin</strong>
              <small>Store manager</small>
            </div>
          </div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
