import { createContext, useContext, useState } from 'react';

const ADMIN_ID = '1001';
const DEFAULT_PASSWORD = 'admin@2024';
const SESSION_KEY = 'cablesale_admin_auth';
const PASSWORD_KEY = 'cablesale_admin_password';

const getStoredPassword = () => localStorage.getItem(PASSWORD_KEY) || DEFAULT_PASSWORD;

interface AdminAuthContextType {
  isAuthenticated: boolean;
  login: (id: string, password: string) => boolean;
  logout: () => void;
  resetPassword: (newPassword: string) => void;
  validateAdminId: (id: string) => boolean;
}

const AdminAuthContext = createContext<AdminAuthContextType>({
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
  resetPassword: () => {},
  validateAdminId: () => false,
});

export const useAdminAuth = () => useContext(AdminAuthContext);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem(SESSION_KEY) === 'true';
  });

  const login = (id: string, password: string): boolean => {
    if (id === ADMIN_ID && password === getStoredPassword()) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  };

  const resetPassword = (newPassword: string) => {
    localStorage.setItem(PASSWORD_KEY, newPassword);
  };

  const validateAdminId = (id: string): boolean => {
    return id === ADMIN_ID;
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, login, logout, resetPassword, validateAdminId }}>
      {children}
    </AdminAuthContext.Provider>
  );
}
