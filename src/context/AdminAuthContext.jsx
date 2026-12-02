import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { tokenStore } from '@/services/api';
import { adminLogin } from '@/services/adminService';

const Ctx = createContext(null);
export const useAdminAuth = () => useContext(Ctx);

function parse(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.exp * 1000 > Date.now() ? { email: payload.sub } : null;
  } catch { return null; }
}

export function AdminAuthProvider({ children }) {
  const [token, setToken] = useState(() => tokenStore.get());
  const logout = useCallback(() => { tokenStore.clear(); setToken(null); }, []);
  useEffect(() => {
    window.addEventListener('admin-logout', logout);
    return () => window.removeEventListener('admin-logout', logout);
  }, [logout]);
  const login = useCallback(async (email, password) => {
    const res = await adminLogin(email, password);
    tokenStore.set(res.token);
    setToken(res.token);
  }, []);
  const user = useMemo(() => (token ? parse(token) : null), [token]);
  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
