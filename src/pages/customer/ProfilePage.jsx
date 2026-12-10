import { Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from '../../context/useAuth'
import { readStorage, writeStorage } from '../../services/storageService'

function ProfilePage() {
  const { user } = useAuth()
  const [address, setAddress] = useState(() => readStorage('creamora_address', { line: '', city: '', state: '', postalCode: '' }))
  const [saved, setSaved] = useState(false)
  if (!user) return <Navigate to="/login" replace />
  return <main className="account-page container-fluid px-4 px-lg-5"><div className="page-title"><div><span className="section-kicker">YOUR DETAILS</span><h1>My <em>profile.</em></h1></div></div><div className="profile-card"><div className="profile-avatar">{user.name?.slice(0, 1).toUpperCase()}</div><div><h2>{user.name}</h2><p>{user.email}</p></div></div><form className="address-card" id="address" onSubmit={(event) => { event.preventDefault(); writeStorage('creamora_address', address); setSaved(true) }}><span className="section-kicker">DEFAULT ADDRESS</span><h2>Where should we send the sweetness?</h2><div className="address-form-grid"><input placeholder="Address" value={address.line} onChange={(e) => setAddress({ ...address, line: e.target.value })} required /><input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required /><input placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} required /><input placeholder="Postal code" value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })} required /></div><button type="submit" className="btn btn-brand">Save address <i className="bi bi-check2" /></button>{saved && <small className="inline-success">Address saved.</small>}</form></main>
}

export default ProfilePage
