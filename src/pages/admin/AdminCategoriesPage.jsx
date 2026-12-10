import { useState } from 'react'
import { readStorage, writeStorage } from '../../services/storageService'

function AdminCategoriesPage() {
  const [categories, setCategories] = useState(() => readStorage('creamora_categories', ['Classics', 'Premium', 'Fruit', 'Chocolate', 'Vegan', 'Ice Cream Cakes']))
  const [name, setName] = useState('')
  const add = (event) => { event.preventDefault(); const value = name.trim(); if (!value || categories.some((category) => category.toLowerCase() === value.toLowerCase())) return; const next = [...categories, value]; setCategories(next); writeStorage('creamora_categories', next); setName('') }
  const remove = (item) => { const next = categories.filter((category) => category !== item); setCategories(next); writeStorage('creamora_categories', next) }
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">CATALOG STRUCTURE</span><h1>Product <em>categories.</em></h1><p>Keep the shop easy to browse and discover.</p></div></div><div className="admin-panel category-admin-panel"><form className="admin-inline-form" onSubmit={add}><input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category name" /><button className="admin-primary-button" type="submit">Add category <i className="bi bi-plus-lg" /></button></form><div className="admin-category-list">{categories.map((category) => <div key={category}><span><i className="bi bi-grid" />{category}</span><button type="button" onClick={() => remove(category)} aria-label={'Delete ' + category}><i className="bi bi-trash3" /></button></div>)}</div></div></div>
}

export default AdminCategoriesPage
