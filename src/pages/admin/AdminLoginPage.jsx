import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { readStorage, writeStorage } from '../../services/storageService'

const defaultAdmin = { name: 'Creamora Admin', email: 'admin@creamora.co', password: 'Creamora@123' }

function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    const storedUsers = readStorage('creamora_admin_users', [])
    const users = Array.isArray(storedUsers) ? storedUsers : []
    const hasDefault = users.some((user) => user.email?.toLowerCase() === defaultAdmin.email)
    if (!hasDefault) writeStorage('creamora_admin_users', [defaultAdmin, ...users])
  }, [])
  const submit = (event) => {
    event.preventDefault()
    const storedUsers = readStorage('creamora_admin_users', [defaultAdmin])
    const users = Array.isArray(storedUsers) ? storedUsers : [defaultAdmin]
    const admin = users.find((user) => user.email.toLowerCase() === email.trim().toLowerCase() && user.password === password)
    if (!admin) { setError('Invalid admin email or password.'); return }
    setError('')
    writeStorage('creamora_admin_auth', { email: admin.email, name: admin.name })
    navigate('/admin', { replace: true })
  }
  return <main className="auth-page admin-login-page container-fluid px-4 px-lg-5"><div className="auth-panel"><div className="admin-login-mark"><i className="bi bi-stars" /><span>STAFF ACCESS</span></div><span className="section-kicker">CREAMORA ADMIN STUDIO</span><h1>Welcome,<br /><em>maker.</em></h1><p>Sign in to manage products, orders and your sweet little world.</p><form onSubmit={submit}><label className="form-field">Staff email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label><label className="form-field">Password<input required type="password" minLength="4" value={password} onChange={(e) => setPassword(e.target.value)} /></label>{error && <small className="admin-login-error" role="alert">{error}</small>}<button className="btn btn-brand w-100" type="submit">Enter studio <i className="bi bi-arrow-right" /></button></form><small><i className="bi bi-shield-check" /> Demo credentials: admin@creamora.co · Creamora@123</small></div></main>
}

export default AdminLoginPage
