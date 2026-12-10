import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { readStorage, writeStorage } from '../../services/storageService'

function AuthPage({ mode = 'login' }) {
  const isRegister = mode === 'register'
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const submit = (event) => {
    event.preventDefault()
    if (!isRegister) {
      const adminUsers = readStorage('creamora_admin_users', [{ name: 'Creamora Admin', email: 'admin@creamora.co', password: 'Creamora@123' }])
      const admin = Array.isArray(adminUsers) && adminUsers.find((item) => item.email?.toLowerCase() === form.email.trim().toLowerCase() && item.password === form.password)
      if (admin) {
        window.localStorage.removeItem('creamora_auth')
        writeStorage('creamora_admin_auth', { email: admin.email, name: admin.name })
        navigate('/admin', { replace: true })
        return
      }
    }
    isRegister ? register(form) : login(form.email)
    const requestedDestination = typeof location.state?.from === 'string' ? location.state.from : location.state?.from?.pathname
    const destination = requestedDestination && !requestedDestination.startsWith('/admin') ? requestedDestination : '/account'
    navigate(destination, { replace: true })
  }
  return <main className="auth-page container-fluid px-4 px-lg-5"><div className="auth-panel"><span className="section-kicker">{isRegister ? 'WELCOME TO THE SCOOP CLUB' : 'WELCOME BACK'}</span><h1>{isRegister ? <>Make room for<br /><em>good things.</em></> : <>Come on in,<br /><em>sweet friend.</em></>}</h1><p>{isRegister ? 'Create an account to save favourites and follow every order.' : 'Sign in to see your saved scoops and orders.'}</p><form onSubmit={submit}>{isRegister && <label className="form-field">Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>}<label className="form-field">Email address<input required type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label className="form-field">Password<input required minLength="6" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label><button className="btn btn-brand w-100" type="submit">{isRegister ? 'Create account' : 'Sign in'} <i className="bi bi-arrow-right" /></button></form><small>{isRegister ? 'Already have an account?' : 'New to Creamora?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create one'}</Link></small></div></main>
}

export default AuthPage
