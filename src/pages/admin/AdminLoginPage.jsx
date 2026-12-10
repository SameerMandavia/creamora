import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const submit = (event) => { event.preventDefault(); window.localStorage.setItem('creamora_admin_auth', JSON.stringify({ email })); navigate('/admin') }
  return <main className="auth-page admin-login-page container-fluid px-4 px-lg-5"><div className="auth-panel"><span className="section-kicker">CREAMORA ADMIN STUDIO</span><h1>Welcome,<br /><em>maker.</em></h1><p>Sign in to manage your sweet little world.</p><form onSubmit={submit}><label className="form-field">Email address<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label><label className="form-field">Password<input required type="password" minLength="4" /></label><button className="btn btn-brand w-100" type="submit">Enter studio <i className="bi bi-arrow-right" /></button></form><small>Demo mode · any valid email works</small></div></main>
}

export default AdminLoginPage
