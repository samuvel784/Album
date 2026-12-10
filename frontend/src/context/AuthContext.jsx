import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { accessEntries, PBKDF2_ITERATIONS } from '../data/access';
import { verifyPassphrase } from '../storage/crypto';
import { getSession, setSession, clearSession } from '../storage/store';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [member, setMember] = useState(null);
  const [expiresAt, setExpiresAt] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    getSession()
      .then((session) => {
        if (!alive) return;
        if (session && session.member) {
          setIsAuthenticated(true);
          setMember(session.member);
          setExpiresAt(session.expires || null);
        }
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  /**
   * Verify a passphrase against every member pass (PBKDF2, client-side).
   * Returns true on success and persists a local session.
   */
  const login = useCallback(async (passphrase) => {
    const value = (passphrase || '').trim();
    if (!value) return false;

    for (const entry of accessEntries) {
      const ok = await verifyPassphrase(value, entry.salt, entry.hash, PBKDF2_ITERATIONS);
      if (ok) {
        const identity = { name: entry.name, role: entry.role, shared: !!entry.shared };
        const session = await setSession(identity);
        setIsAuthenticated(true);
        setMember(identity);
        setExpiresAt(session.expires);
        return true;
      }
    }
    return false;
  }, []);

  const logout = useCallback(async () => {
    await clearSession();
    setIsAuthenticated(false);
    setMember(null);
    setExpiresAt(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, member, loading, expiresAt, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
