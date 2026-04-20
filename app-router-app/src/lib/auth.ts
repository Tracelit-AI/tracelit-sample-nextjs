export interface User {
  id: string
  email: string
  password: string
  name: string
  plan: string
  createdAt: string
}

export interface Session {
  userId: string
  email: string
  name: string
  plan: string
}

const USERS_KEY = 'tl_users'
const SESSION_KEY = 'tl_session'

export function getUsers(): User[] {
  if (typeof window === 'undefined') return []
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveUsers(users: User[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function register(name: string, email: string, password: string, plan = 'free'): { error?: string; user?: User } {
  const users = getUsers()
  if (users.find((u) => u.email === email)) {
    return { error: 'Email already registered' }
  }
  const user: User = {
    id: `user_${Date.now()}`,
    email,
    password,
    name,
    plan,
    createdAt: new Date().toISOString(),
  }
  saveUsers([...users, user])
  return { user }
}

export function login(email: string, password: string): { error?: string; session?: Session } {
  const users = getUsers()
  const user = users.find((u) => u.email === email && u.password === password)
  if (!user) return { error: 'Invalid email or password' }
  const session: Session = { userId: user.id, email: user.email, name: user.name, plan: user.plan }
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  return { session }
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null')
  } catch {
    return null
  }
}
