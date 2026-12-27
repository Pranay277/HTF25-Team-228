import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { IS_DEMO_MODE } from '../config'
import { api } from '../lib/api'
import { clearSession, loadSession, saveSession } from '../lib/storage'
import type { AuthSession } from '../types/api'

interface AuthContextValue {
  session: AuthSession | null
  isGuest: boolean
  email: string
  isAuthenticated: boolean
  isDemo: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string) => Promise<void>
  continueAsGuest: () => void
  signOut: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

const GUEST_SESSION: AuthSession = {
  access_token: 'demo-guest-session',
  user: { id: 'demo-guest', email: 'guest@stylo.app' },
  email: 'guest@stylo.app',
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => loadSession<AuthSession>())
  const [isGuest, setIsGuest] = useState<boolean>(
    () => loadSession<AuthSession>()?.access_token === GUEST_SESSION.access_token,
  )

  const establish = useCallback((next: AuthSession, guest = false) => {
    saveSession(next)
    setIsGuest(guest)
    setSession(next)
  }, [])

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (IS_DEMO_MODE) {
        if (password.length < 6) throw new Error('Password must be at least 6 characters.')
        establish({
          access_token: `demo-${btoa(email).replace(/=/g, '')}`,
          user: { id: 'demo-user', email },
          email,
        })
        return
      }
      const next = await api.login(email.trim(), password)
      if (!next?.access_token) throw new Error('Sign in did not return a session. Please try again.')
      establish(next)
    },
    [establish],
  )

  const signUp = useCallback(
    async (email: string, password: string) => {
      if (IS_DEMO_MODE) {
        if (password.length < 6) throw new Error('Password must be at least 6 characters.')
        establish({
          access_token: `demo-${btoa(email).replace(/=/g, '')}`,
          user: { id: 'demo-user', email },
          email,
        })
        return
      }
      const next = await api.signup(email.trim(), password)
      if (!next?.access_token) {
        throw new Error('Account created. Please check your email to confirm, then sign in.')
      }
      establish(next)
    },
    [establish],
  )

  const continueAsGuest = useCallback(() => {
    establish(GUEST_SESSION, true)
  }, [establish])

  const signOut = useCallback(() => {
    clearSession()
    setIsGuest(false)
    setSession(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      isGuest,
      email: session?.email ?? session?.user?.email ?? '',
      isAuthenticated: session !== null,
      isDemo: IS_DEMO_MODE,
      signIn,
      signUp,
      continueAsGuest,
      signOut,
    }),
    [session, isGuest, signIn, signUp, continueAsGuest, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
