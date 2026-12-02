import { createContext, useCallback, useEffect, useMemo, useState } from 'react';

export const WishlistContext = createContext(null);
const read = () => { try { return JSON.parse(localStorage.getItem('vaigai-wishlist')) || []; } catch { return []; } };

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(read);
  useEffect(() => { try { localStorage.setItem('vaigai-wishlist', JSON.stringify(ids)); } catch { /* storage unavailable */ } }, [ids]);
  const toggle = useCallback((id) => setIds((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id])), []);
  const value = useMemo(() => ({ ids, toggle, has: (id) => ids.includes(id) }), [ids, toggle]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
