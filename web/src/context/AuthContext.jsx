import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import * as authApi from '../api/auth'
import {
  getToken,
  setToken as persistToken,
  clearToken,
} from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setTokenState] = useState(() => getToken())
  // `loading` is true until we've attempted to restore the session on mount.
  const [loading, setLoading] = useState(true)

  // On mount: if a token exists, restore the user via /me. Logout on failure.
  useEffect(() => {
    let active = true
    async function restore() {
      const existing = getToken()
      if (!existing) {
        setLoading(false)
        return
      }
      try {
        const { user: me } = await authApi.me()
        if (active) {
          setUser(me)
          setTokenState(existing)
        }
      } catch {
        // Invalid/expired token (client already clears on 401).
        clearToken()
        if (active) {
          setUser(null)
          setTokenState(null)
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    restore()
    return () => {
      active = false
    }
  }, [])

  const applyAuth = useCallback((data) => {
    persistToken(data.token)
    setTokenState(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const login = useCallback(
    async (credentials) => {
      const data = await authApi.login(credentials)
      return applyAuth(data)
    },
    [applyAuth]
  )

  const register = useCallback(
    async (payload) => {
      const data = await authApi.register(payload)
      return applyAuth(data)
    },
    [applyAuth]
  )

  const logout = useCallback(() => {
    clearToken()
    setUser(null)
    setTokenState(null)
  }, [])

  // Allow pages to update the cached user's bookmarks list in place.
  const setBookmarks = useCallback((bookmarks) => {
    setUser((prev) => (prev ? { ...prev, bookmarks } : prev))
  }, [])

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    setBookmarks,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam <AuthProvider>')
  }
  return ctx
}
