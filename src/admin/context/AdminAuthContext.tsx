import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { AdminApiError, adminApi, type AdminUser } from '../api/adminClient';

interface AdminAuthContextValue {
  admin: AdminUser | null;
  loading: boolean;
  forbidden: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [forbidden, setForbidden] = useState(false);

  const refreshSession = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.me();
      setAdmin(data.admin);
      setForbidden(false);
    } catch (err) {
      if (err instanceof AdminApiError && err.status === 403) {
        setForbidden(true);
      } else {
        setForbidden(false);
      }
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const login = async (identifier: string, password: string) => {
    const data = await adminApi.login(identifier, password);
    setAdmin(data.admin);
    setForbidden(false);
  };

  const logout = async () => {
    await adminApi.logout();
    setAdmin(null);
    setForbidden(false);
  };

  return (
    <AdminAuthContext.Provider value={{ admin, loading, forbidden, login, logout, refreshSession }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  }
  return ctx;
}
