import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import EmptyState from '@/components/common/EmptyState';
import Button from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';
import { useLang } from '@/i18n/LanguageContext';

export default function CartDrawer() {
  const { t } = useLang();
  const { items, drawerOpen, setDrawerOpen } = useCart();
  const close = () => setDrawerOpen(false);
  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, setDrawerOpen]);
  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside role="dialog" aria-modal="true" aria-label={t('Shopping cart')} className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }}>
            <div className="flex items-center justify-between bg-maroon px-5 py-4 text-gold-light"><h2 className="text-xl font-bold">{t('Your Cart')}</h2><button aria-label={t('Close cart')} onClick={close}><X /></button></div>
            {items.length ? (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto p-4">{items.map((i) => <CartItem key={i.id} item={i} />)}</ul>
                <div className="space-y-3 border-t border-gold/40 p-4"><CartSummary />
                  <div className="grid grid-cols-2 gap-3"><Button to="/cart" variant="outline" className="!text-maroon" onClick={close}>{t('View Cart')}</Button><Button to="/checkout" variant="maroon" onClick={close}>{t('Checkout')}</Button></div></div>
              </>
            ) : <EmptyState emoji="🛒" title="Your cart is empty" text="Add some snacks to get started." actionLabel="Shop now" actionTo="/shop" />}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}