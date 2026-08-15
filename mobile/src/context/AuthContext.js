import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import * as authApi from '../api/auth';
import { setToken, clearToken, setUnauthorizedHandler } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true); // true while restoring session on launch

  // Clears everything (used by logout and by a 401 from the API layer).
  const clearSession = useCallback(async () => {
    await clearToken();
    setTokenState(null);
    setUser(null);
  }, []);

  // Register the 401 handler so any protected request that fails auth logs out.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      // Fire and forget — clear local state.
      clearSession();
    });
    return () => setUnauthorizedHandler(null);
  }, [clearSession]);

  // Restore session on mount: if a token is stored, verify it via me().
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const data = await authApi.me(); // apiFetch attaches the stored token
        if (active && data && data.user) {
          setUser(data.user);
        }
      } catch (e) {
        // No/invalid token — stay logged out (401 handler already cleared it).
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const applyAuth = useCallback(async (data) => {
    if (!data || !data.token) {
      throw new Error('Respons server tidak valid.');
    }
    await setToken(data.token);
    setTokenState(data.token);
    setUser(data.user || null);
    return data.user;
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      const data = await authApi.login({ email, password });
      return applyAuth(data);
    },
    [applyAuth]
  );

  const register = useCallback(
    async ({ name, email, password }) => {
      const data = await authApi.register({ name, email, password });
      return applyAuth(data);
    },
    [applyAuth]
  );

  const logout = useCallback(async () => {
    await clearSession();
  }, [clearSession]);

  // Let screens update the cached user (e.g. after bookmark toggle changes user.bookmarks).
  const updateUser = useCallback((updater) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, login, register, logout, updateUser }),
    [user, token, loading, login, register, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  }
  return ctx;
}

export default AuthContext;
