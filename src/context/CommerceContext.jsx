import { useState } from 'react'
import { readStorage, writeStorage } from '../services/storageService'
import { products } from '../data/products'
import { CommerceContext } from './CommerceContextValue'

const normalizeProduct = (product) => ({ ...product, id: product.id || product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') })
const mergeCatalog = (stored) => {
  const defaults = products.map(normalizeProduct)
  const saved = Array.isArray(stored) ? stored.map(normalizeProduct) : []
  const savedById = new Map(saved.map((item) => [item.id, item]))
  const mergedDefaults = defaults.map((item) => savedById.get(item.id) || item)
  const customItems = saved.filter((item) => !defaults.some((defaultItem) => defaultItem.id === item.id))
  return [...mergedDefaults, ...customItems]
}

export function CommerceProvider({ children }) {
  const [catalog, setCatalog] = useState(() => mergeCatalog(readStorage('creamora_products', products)))
  const [cart, setCart] = useState(() => readStorage('creamora_cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('creamora_wishlist', []))
  const [orders, setOrders] = useState(() => readStorage('creamora_orders', []))
  const updateCart = (next) => { setCart(next); writeStorage('creamora_cart', next) }
  const addToCart = (product, size = product.sizes?.[0] || '500 ml') => {
    const normalized = normalizeProduct(product)
    const key = `${normalized.id}-${size}`
    const existing = cart.find((item) => item.key === key)
    updateCart(existing ? cart.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item) : [...cart, { ...normalized, size, key, quantity: 1 }])
  }
  const changeQuantity = (key, quantity) => updateCart(quantity < 1 ? cart.filter((item) => item.key !== key) : cart.map((item) => item.key === key ? { ...item, quantity } : item))
  const toggleWishlist = (product) => {
    const normalized = normalizeProduct(product)
    const exists = wishlist.some((item) => item.id === normalized.id)
    const next = exists ? wishlist.filter((item) => item.id !== normalized.id) : [...wishlist, normalized]
    setWishlist(next); writeStorage('creamora_wishlist', next)
  }
  const placeOrder = (customer, paymentMethod, discount = 0, delivery = 0) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const nextCatalog = catalog.map((product) => { const line = cart.find((item) => item.id === product.id); return line ? { ...product, stock: Math.max(0, (product.stock ?? 24) - line.quantity) } : product })
    saveCatalog(nextCatalog)
    // Order IDs are generated only when the checkout event is submitted.
    // eslint-disable-next-line react-hooks/purity
    const order = { id: `CR-${Date.now().toString().slice(-7)}`, date: new Date().toISOString(), customer, paymentMethod, items: cart, subtotal, discount, delivery, total: subtotal - discount + Number(delivery), status: 'Pending', stockRestored: false }
    const next = [order, ...orders]
    setOrders(next); writeStorage('creamora_orders', next); writeStorage('creamora_last_order', order); updateCart([])
    return order
  }
  const updateOrderStatus = (id, status) => {
    const current = orders.find((order) => order.id === id)
    if (!current) return
    let nextCatalog = catalog
    const cancelling = status === 'Cancelled' && current.status !== 'Cancelled' && !current.stockRestored
    if (cancelling) nextCatalog = catalog.map((product) => { const line = current.items.find((item) => item.id === product.id); return line ? { ...product, stock: (product.stock ?? 0) + line.quantity } : product })
    if (cancelling) saveCatalog(nextCatalog)
    const next = orders.map((order) => order.id === id ? { ...order, status, stockRestored: order.stockRestored || cancelling } : order)
    setOrders(next); writeStorage('creamora_orders', next)
  }
  const saveCatalog = (next) => { setCatalog(next); writeStorage('creamora_products', next) }
  const addProduct = (product) => saveCatalog([...catalog, { ...product, id: product.id || `custom-${Date.now()}`, image: product.image || products[0].image }])
  const updateProduct = (product) => saveCatalog(catalog.map((item) => item.id === product.id ? product : item))
  const deleteProduct = (id) => saveCatalog(catalog.filter((item) => item.id !== id))
  const value = { products: catalog, cart, wishlist, orders, addToCart, changeQuantity, toggleWishlist, placeOrder, updateOrderStatus, addProduct, updateProduct, deleteProduct, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), cartTotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) }
  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
}
