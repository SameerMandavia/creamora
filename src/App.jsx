import { Navigate, Routes, Route, useLocation } from 'react-router-dom'
import SiteHeader from './components/common/SiteHeader'
import SiteFooter from './components/common/SiteFooter'
import HomePage from './pages/customer/HomePage'
import ShopPage from './pages/customer/ShopPage'
import ProductDetailsPage from './pages/customer/ProductDetailsPage'
import CartPage from './pages/customer/CartPage'
import WishlistPage from './pages/customer/WishlistPage'
import CheckoutPage from './pages/customer/CheckoutPage'
import OrderConfirmationPage from './pages/customer/OrderConfirmationPage'
import AuthPage from './pages/customer/AuthPage'
import AccountPage from './pages/customer/AccountPage'
import OrdersPage from './pages/customer/OrdersPage'
import OrderDetailsPage from './pages/customer/OrderDetailsPage'
import ProfilePage from './pages/customer/ProfilePage'
import AdminLayout from './components/admin/AdminLayout'
import AdminOverviewPage from './pages/admin/AdminOverviewPage'
import AdminPlaceholderPage from './pages/admin/AdminPlaceholderPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import AdminInventoryPage from './pages/admin/AdminInventoryPage'
import AdminCouponsPage from './pages/admin/AdminCouponsPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'
import CakesPage from './pages/customer/CakesPage'
import AboutPage from './pages/customer/AboutPage'
import ContactPage from './pages/customer/ContactPage'
import CustomizePage from './pages/customer/CustomizePage'
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage'
import AdminCustomersPage from './pages/admin/AdminCustomersPage'
import AdminReviewsPage from './pages/admin/AdminReviewsPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import './App.css'

function PlaceholderPage() {
  return <main className="placeholder-page"><p className="eyebrow">COMING NEXT</p><h1>This Creamora experience is being <em>churned.</em></h1><p>Phase 3 will bring the customer homepage and product collection to life.</p></main>
}

function App() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  return (
    <div className="creamora-shell">
      {!isAdmin && <SiteHeader />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/collections" element={<Navigate to="/shop" replace />} />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation/:orderId" element={<OrderConfirmationPage />} />
        <Route path="/cakes" element={<CakesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/customize" element={<CustomizePage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/account/orders" element={<OrdersPage />} />
        <Route path="/account/orders/:orderId" element={<OrderDetailsPage />} />
        <Route path="/account/profile" element={<ProfilePage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="orders" element={<AdminOrdersPage />} />
          <Route path="inventory" element={<AdminInventoryPage />} />
          <Route path="coupons" element={<AdminCouponsPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="customers" element={<AdminCustomersPage />} />
          <Route path="reviews" element={<AdminReviewsPage />} />
          <Route path="*" element={<AdminPlaceholderPage />} />
        </Route>
        <Route path="*" element={<PlaceholderPage />} />
      </Routes>
      {!isAdmin && <SiteFooter />}
    </div>
  )
}

export default App
