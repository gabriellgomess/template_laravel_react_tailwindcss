import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { apiFetch } from '../lib/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('auth.token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('auth.user');
    return raw ? JSON.parse(raw) : null;
  });
  const [loading, setLoading] = useState(false);

  const isAuthenticated = !!token;

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const data = await apiFetch('/login', { method: 'POST', body: { email, password } });
      const nextToken = data?.token;
      const nextUser = data?.data || null;
      if (!nextToken) throw new Error('Token não retornado');
      setToken(nextToken);
      setUser(nextUser);
      localStorage.setItem('auth.token', nextToken);
      localStorage.setItem('auth.user', JSON.stringify(nextUser));
      return { ok: true };
    } catch (err) {
      return { ok: false, message: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      if (token) {
        await apiFetch('/logout', { method: 'POST', token });
      }
    } catch (_) {
      // Ignora erro de logout
    } finally {
      localStorage.removeItem('auth.token');
      localStorage.removeItem('auth.user');
      setToken(null);
      setUser(null);
    }
  }, [token]);

  const value = useMemo(
    () => ({ token, user, isAuthenticated, login, logout, loading }),
    [token, user, isAuthenticated, login, logout, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
};


