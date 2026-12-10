import { Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/useAuth'
import { readStorage, writeStorage } from '../../services/storageService'
import { useToast } from '../../context/ToastContext'

function ProfilePage() {
  const { user } = useAuth()
  const { showToast } = useToast()
  const [address, setAddress] = useState(() => readStorage('creamora_address', { line: '', city: '', state: '', postalCode: '' }))
  const [saved, setSaved] = useState(false)
  if (!user) return <Navigate to="/login" replace />
  const update = (field) => (event) => setAddress({ ...address, [field]: event.target.value })
  const save = (event) => { event.preventDefault(); writeStorage('creamora_address', address); setSaved(true); showToast('Your delivery address was saved.') }
  return <main className="account-page container-fluid px-4 px-lg-5"><div className="page-title"><div><span className="section-kicker">YOUR DETAILS</span><h1>My <em>profile.</em></h1></div></div><div className="profile-card"><div className="profile-avatar">{user.name?.slice(0, 1).toUpperCase()}</div><div><h2>{user.name}</h2><p>{user.email}</p></div></div><form className="address-card" id="address" onSubmit={save}><span className="section-kicker">DEFAULT ADDRESS</span><h2>Where should we send the sweetness?</h2><div className="address-form-grid"><input placeholder="Address" value={address.line} onChange={update('line')} required /><input placeholder="City" value={address.city} onChange={update('city')} required /><input placeholder="State" value={address.state} onChange={update('state')} required /><input placeholder="Postal code" value={address.postalCode} onChange={update('postalCode')} required /></div><button type="submit" className="btn btn-brand">Save address <i className="bi bi-check2" /></button>{saved && <small className="inline-success">Address saved.</small>}</form></main>
}

export default ProfilePage
