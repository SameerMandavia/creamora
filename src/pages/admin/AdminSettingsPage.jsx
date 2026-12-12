import { useState } from 'react'
import { readStorage, writeStorage } from '../../services/storageService'
import { useToast } from '../../context/ToastContext'

function AdminSettingsPage() {
  const [settings, setSettings] = useState(() => readStorage('creamora_settings', { name: 'Creamora', email: 'hello@creamora.co', phone: '+91 98765 43210', address: '12 Rosewood Lane, Mumbai', delivery: 0, minimum: 499 }))
  const [saved, setSaved] = useState(false)
  const { showToast } = useToast()
  const update = (event) => setSettings({ ...settings, [event.target.name]: event.target.value })
  const save = (event) => { event.preventDefault(); writeStorage('creamora_settings', settings); setSaved(true); showToast('Store settings saved.'); window.setTimeout(() => setSaved(false), 2200) }
  return <div className="admin-overview"><div className="admin-page-heading"><div><span className="admin-eyebrow">STORE CONFIGURATION</span><h1>Make it <em>yours.</em></h1><p>Small details that keep Creamora feeling like Creamora.</p></div>{saved && <span className="settings-saved"><i className="bi bi-check2" /> Saved</span>}</div><form className="admin-panel settings-form" onSubmit={save}><div className="settings-section"><span className="admin-eyebrow">STORE DETAILS</span><h2>Your storefront</h2><div className="admin-form-grid"><label>Store name<input name="name" value={settings.name} onChange={update} /></label><label>Store email<input name="email" type="email" value={settings.email} onChange={update} /></label><label>Store phone<input name="phone" value={settings.phone} onChange={update} /></label><label>Store address<input name="address" value={settings.address} onChange={update} /></label></div></div><div className="settings-section"><span className="admin-eyebrow">DELIVERY & CHECKOUT</span><h2>Keep it moving</h2><div className="admin-form-grid"><label>Delivery charge<input name="delivery" type="number" value={settings.delivery} onChange={update} /></label><label>Minimum order value<input name="minimum" type="number" value={settings.minimum} onChange={update} /></label></div></div><button className="admin-primary-button" type="submit">Save settings <i className="bi bi-check2" /></button></form></div>
}

export default AdminSettingsPage
