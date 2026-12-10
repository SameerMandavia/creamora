import { useState } from 'react'
import { readStorage, writeStorage } from '../services/storageService'
import { products } from '../data/products'
import { CommerceContext } from './CommerceContextValue'

export function CommerceProvider({ children }) {
  const [catalog, setCatalog] = useState(() => readStorage('creamora_products', products))
  const [cart, setCart] = useState(() => readStorage('creamora_cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('creamora_wishlist', []))
  const [orders, setOrders] = useState(() => readStorage('creamora_orders', []))
  const updateCart = (next) => { setCart(next); writeStorage('creamora_cart', next) }
  const addToCart = (product, size = product.sizes?.[0] || '500 ml') => {
    const key = `${product.id}-${size}`
    const existing = cart.find((item) => item.key === key)
    updateCart(existing ? cart.map((item) => item.key === key ? { ...item, quantity: item.quantity + 1 } : item) : [...cart, { ...product, size, key, quantity: 1 }])
  }
  const changeQuantity = (key, quantity) => updateCart(quantity < 1 ? cart.filter((item) => item.key !== key) : cart.map((item) => item.key === key ? { ...item, quantity } : item))
  const toggleWishlist = (product) => {
    const exists = wishlist.some((item) => item.id === product.id)
    const next = exists ? wishlist.filter((item) => item.id !== product.id) : [...wishlist, product]
    setWishlist(next); writeStorage('creamora_wishlist', next)
  }
  const placeOrder = (customer, paymentMethod, discount = 0) => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const order = { id: `CR-${Date.now().toString().slice(-7)}`, date: new Date().toISOString(), customer, paymentMethod, items: cart, subtotal, discount, delivery: 0, total: subtotal - discount, status: 'Pending' }
    const next = [order, ...orders]
    setOrders(next); writeStorage('creamora_orders', next); updateCart([])
    return order
  }
  const saveCatalog = (next) => { setCatalog(next); writeStorage('creamora_products', next) }
  const addProduct = (product) => saveCatalog([...catalog, { ...product, id: product.id || `custom-${Date.now()}`, image: product.image || products[0].image }])
  const updateProduct = (product) => saveCatalog(catalog.map((item) => item.id === product.id ? product : item))
  const deleteProduct = (id) => saveCatalog(catalog.filter((item) => item.id !== id))
  const value = { products: catalog, cart, wishlist, orders, addToCart, changeQuantity, toggleWishlist, placeOrder, addProduct, updateProduct, deleteProduct, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), cartTotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) }
  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
}
