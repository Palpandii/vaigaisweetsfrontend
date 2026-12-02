import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyState from '@/components/common/EmptyState';
import Button from '@/components/ui/Button';
import CartItem from '@/features/cart/CartItem';
import CartSummary from '@/features/cart/CartSummary';
import { useCart } from '@/hooks/useCart';
import { useLang } from '@/i18n/LanguageContext';

export default function Cart() {
  const { t } = useLang();
  const { items } = useCart();
  return (
    <div className="container-x section-y">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart' }]} />
      <h1 className="mb-6 text-3xl font-bold text-maroon-dark">{t('Shopping Cart')}</h1>
      {!items.length ? <EmptyState emoji="🛒" title="Your cart is empty" text="Add some snacks to get started." actionLabel="Shop now" actionTo="/shop" /> : (
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <ul className="space-y-3">{items.map((i) => <CartItem key={i.id} item={i} />)}</ul>
          <div className="space-y-4 self-start"><CartSummary /><Button to="/checkout" variant="maroon" size="lg" className="w-full">{t('Proceed to Checkout')}</Button></div>
        </div>
      )}
    </div>
  );
}