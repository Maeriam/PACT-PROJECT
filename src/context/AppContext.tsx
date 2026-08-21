import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { UserRole } from '../types'
import { DEMO_CLIENT, DEMO_ARTISAN_USER } from '../data/mock'
import { AuthAPI, getToken, setToken, clearToken } from '../services/api'

export interface AppUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: UserRole
  state: string
  city: string
  profileImage?: string
  createdAt?: string
  walletBalance?: number
  pendingBalance?: number
  totalEarnings?: number
  verificationStatus?: string
  rating?: number
  reviewCount?: number
  completedJobs?: number
  services?: string[]
}

interface AppContextType {
  user: AppUser | null
  role: UserRole | null
  loading: boolean
  authError: string | null
  login: (email: string, password: string) => Promise<AppUser>
  demoLogin: (role: UserRole) => Promise<void>
  signupClient: (data: Record<string, unknown>) => Promise<void>
  signupArtisan: (data: Record<string, unknown>) => Promise<void>
  logout: () => void
  unreadNotifications: number
  unreadMessages: number
}

const AppContext = createContext<AppContextType | null>(null)

function normalizeUser(raw: Record<string, unknown>, artisanProfile?: Record<string, unknown> | null): AppUser {
  // The handoff doesn't pin down whether artisan-only fields (services, rating,
  // verificationStatus, etc.) come back flattened onto `user` or nested as a
  // separate `artisanProfile` object — this handles either shape safely.
  // TODO: once the real /auth/login and /auth/me responses are confirmed,
  // this can be simplified to match exactly.
  const profile = artisanProfile || (raw.artisanProfile as Record<string, unknown> | undefined) || {}
  const merged = { ...raw, ...profile }
  return {
    id: (raw._id as string) || (raw.id as string),
    firstName: raw.firstName as string,
    lastName: raw.lastName as string,
    email: raw.email as string,
    phone: raw.phone as string,
    role: raw.role as UserRole,
    state: raw.state as string,
    city: raw.city as string,
    profileImage: raw.profileImage as string,
    createdAt: raw.createdAt as string,
    walletBalance: raw.walletBalance as number,
    pendingBalance: raw.pendingBalance as number,
    totalEarnings: raw.totalEarnings as number,
    verificationStatus: merged.verificationStatus as string,
    rating: merged.rating as number,
    reviewCount: merged.reviewCount as number,
    completedJobs: merged.completedJobs as number,
    services: merged.services as string[],
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)
  const [role, setRole] = useState<UserRole | null>(null)
  const [loading, setLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)

  // Restore session from a saved token on first load
  useEffect(() => {
    const token = getToken()
    if (!token) { setLoading(false); return }
    AuthAPI.me()
      .then((res) => {
        const u = normalizeUser(res.user, res.artisanProfile)
        setUser(u)
        setRole(u.role)
      })
      .catch(() => clearToken())
      .finally(() => setLoading(false))
  }, [])

  const login = async (email: string, password: string) => {
    setAuthError(null)
    try {
      const res = await AuthAPI.login(email, password)
      setToken(res.token)
      const u = normalizeUser(res.user, res.artisanProfile)
      setUser(u)
      setRole(u.role)
      return u
    } catch (err) {
      // If the backend simply isn't running (network failure, not a rejected
      // login), fall back to the offline prototype behavior so the UI is
      // still explorable without MongoDB/Express up.
      if (err instanceof TypeError) {
        const guessedRole: UserRole = email.includes('artisan') || email.includes('chinedu') ? 'artisan' : 'client'
        const demoUser = (guessedRole === 'client' ? DEMO_CLIENT : DEMO_ARTISAN_USER) as AppUser
        setUser(demoUser)
        setRole(guessedRole)
        return demoUser
      }
      setAuthError((err as Error).message)
      throw err
    }
  }

  const demoLogin = async (r: UserRole) => {
    const creds = r === 'client'
      ? { email: 'tunde@demo.com', password: 'password123' }
      : { email: 'chinedu@demo.com', password: 'password123' }
    try {
      await login(creds.email, creds.password)
    } catch {
      setUser((r === 'client' ? DEMO_CLIENT : DEMO_ARTISAN_USER) as AppUser)
      setRole(r)
    }
  }

  const signupClient = async (data: Record<string, unknown>) => {
    setAuthError(null)
    try {
      const res = await AuthAPI.signupClient(data)
      setToken(res.token)
      const u = normalizeUser(res.user)
      setUser(u)
      setRole(u.role)
    } catch (err) {
      if (err instanceof TypeError) {
        setUser({ ...(DEMO_CLIENT as AppUser), ...(data as Partial<AppUser>), role: 'client' })
        setRole('client')
        return
      }
      setAuthError((err as Error).message)
      throw err
    }
  }

  const signupArtisan = async (data: Record<string, unknown>) => {
    setAuthError(null)
    try {
      const res = await AuthAPI.signupArtisan(data)
      setToken(res.token)
      const u = normalizeUser(res.user, res.artisanProfile)
      setUser(u)
      setRole(u.role)
    } catch (err) {
      if (err instanceof TypeError) {
        setUser({ ...(DEMO_ARTISAN_USER as AppUser), ...(data as Partial<AppUser>), role: 'artisan', verificationStatus: 'pending' })
        setRole('artisan')
        return
      }
      setAuthError((err as Error).message)
      throw err
    }
  }

  const logout = () => {
    clearToken()
    setUser(null)
    setRole(null)
  }

  return (
    <AppContext.Provider
      value={{ user, role, loading, authError, login, demoLogin, signupClient, signupArtisan, logout, unreadNotifications: 2, unreadMessages: 1 }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}