import { useState } from 'react'
import { readStorage, writeStorage } from '../services/storageService'
import { AuthContext } from './AuthContextValue'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage('creamora_auth', null))
  const login = (email) => { const next = { name: email.split('@')[0], email }; setUser(next); writeStorage('creamora_auth', next) }
  const register = (details) => { setUser(details); writeStorage('creamora_auth', details) }
  const logout = () => { setUser(null); window.localStorage.removeItem('creamora_auth') }
  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}
