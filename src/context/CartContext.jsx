import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { cartTotals } from '@/utils/cartMath';
import { USE_API } from '@/services/api';

export const CartContext = createContext(null);
// In API mode product ids are numbers; drop any old mock-mode items (string ids) so orders never fail.
const read = () => { try { const l = JSON.parse(localStorage.getItem('vaigai-cart')) || []; return USE_API ? l.filter((i) => Number.isInteger(i.id)) : l; } catch { return []; } };

export function CartProvider({ children }) {
  const [items, setItems] = useState(read);
  const [drawerOpen, setDrawerOpen] = useState(false);
  useEffect(() => { try { localStorage.setItem('vaigai-cart', JSON.stringify(items)); } catch { /* storage unavailable */ } }, [items]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((l) => (l.some((i) => i.id === product.id)
      ? l.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i))
      : [...l, { ...product, qty }]));
    setDrawerOpen(true);
  }, []);
  const removeItem = useCallback((id) => setItems((l) => l.filter((i) => i.id !== id)), []);
  const setQty = useCallback((id, qty) => setItems((l) => (qty < 1 ? l.filter((i) => i.id !== id) : l.map((i) => (i.id === id ? { ...i, qty } : i)))), []);
  const clear = useCallback(() => setItems([]), []);
  const totals = useMemo(() => cartTotals(items), [items]);
  const value = useMemo(() => ({ items, ...totals, drawerOpen, setDrawerOpen, addItem, removeItem, setQty, clear }), [items, totals, drawerOpen, addItem, removeItem, setQty, clear]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
