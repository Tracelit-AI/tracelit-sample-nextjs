'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { Session, getSession, login as authLogin, logout as authLogout, register as authRegister } from '@/lib/auth'

interface AuthContextValue {
  session: Session | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ error?: string }>
  register: (name: string, email: string, password: string, plan?: string) => Promise<{ error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => getSession())
  const loading = false

  async function login(email: string, password: string) {
    const result = authLogin(email, password)
    if (result.session) setSession(result.session)
    return { error: result.error }
  }

  async function register(name: string, email: string, password: string, plan = 'free') {
    const result = authRegister(name, email, password, plan)
    if (result.error) return { error: result.error }
    const loginResult = authLogin(email, password)
    if (loginResult.session) setSession(loginResult.session)
    return {}
  }

  function logout() {
    authLogout()
    setSession(null)
  }

  return (
    <AuthContext.Provider value={{ session, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
