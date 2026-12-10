import { useState } from 'react'
import { readStorage, writeStorage } from '../services/storageService'
import { products } from '../data/products'
import { CommerceContext } from './CommerceContextValue'

export function CommerceProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('creamora_cart', []))
  const [wishlist, setWishlist] = useState(() => readStorage('creamora_wishlist', []))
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
  const value = { products, cart, wishlist, addToCart, changeQuantity, toggleWishlist, cartCount: cart.reduce((sum, item) => sum + item.quantity, 0), cartTotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0) }
  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
}
