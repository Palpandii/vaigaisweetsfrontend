import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyState from '@/components/common/EmptyState';
import Button from '@/components/ui/Button';
import CheckoutForm from '@/features/checkout/CheckoutForm';
import CartSummary from '@/features/cart/CartSummary';
import CouponBox from '@/features/checkout/CouponBox';
import UpiPayment from '@/features/payment/UpiPayment';
import { useAsync } from '@/hooks/useAsync';
import { useCart } from '@/hooks/useCart';
import { orderCart } from '@/utils/whatsapp';
import { formatCurrency } from '@/utils/format';
import { createOrder, getDeliveryQuote, getPaymentConfig } from '@/services/productService';
import { USE_API, errorMessage } from '@/services/api';
import { useLang } from '@/i18n/LanguageContext';

export default function Checkout() {
  const { t } = useLang();
  const { items, total, subtotal, clear } = useCart();
  const [coupon, setCoupon] = useState(null);
  const { data: payConfig } = useAsync(getPaymentConfig);
  const [method, setMethod] = useState('COD');
  const [pincode, setPincode] = useState('');
  const payable = Math.max(0, subtotal - (Number(coupon?.discount) || 0));
  const { data: quote } = useAsync(() => (USE_API && /^\d{6}$/.test(pincode) ? getDeliveryQuote(pincode, payable) : null), [pincode, payable]);
  const [placed, setPlaced] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (form) => {
    if (!USE_API) { orderCart(items, total, form); clear(); setPlaced({}); return; }
    setBusy(true);
    setError('');
    try {
      const res = await createOrder({
        name: form.name, phone: form.phone, email: form.email || null, address: form.address, pincode: form.pincode,
        items: items.map((i) => ({ productId: i.id, quantity: i.qty })), couponCode: coupon?.code || null,
        paymentMethod: payConfig?.upiEnabled ? method : 'COD',
      });
      setPlaced({ orderNumber: res.orderNumber, total: res.total, discount: res.discount, paymentMethod: res.paymentMethod, payStatus: res.paymentStatus, deliveryCharge: res.deliveryCharge, items, form });
      clear();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  };

  const upiDue = placed?.paymentMethod === 'UPI' && placed.payStatus !== 'SUBMITTED' && payConfig?.upiEnabled;
  if (placed?.orderNumber) {
    return (
      <div className="container-x section-y">
        <div className="mx-auto max-w-md text-center">
          <div className="text-6xl">🎉</div>
          <h1 className="mt-4 text-2xl font-bold text-maroon-dark">{upiDue ? t('Order placed! Please complete your payment') : t('Order placed!')}</h1>
          <p className="mt-2 text-sm text-brown/80">{t('Your order number is')} <strong>{placed.orderNumber}</strong> ({formatCurrency(placed.total)}{Number(placed.discount) > 0 ? `, ${t('you saved {amount}', { amount: formatCurrency(placed.discount) })}` : ''}). {t('We will call you to confirm delivery.')}</p>
          {upiDue && <div className="mt-6"><UpiPayment orderNumber={placed.orderNumber} phone={placed.form.phone} amount={placed.total} config={payConfig} onSubmitted={(t) => setPlaced((p) => ({ ...p, payStatus: t.paymentStatus }))} /></div>}
          {placed.paymentMethod === 'UPI' && placed.payStatus === 'SUBMITTED' && <p className="mt-6 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-800">{t('Thank you! We received your payment reference and will confirm your payment shortly. You can check the status any time on the Track Order page.')}</p>}
          <Button variant="green" className="mt-6" onClick={() => orderCart(placed.items, placed.total, placed.form, placed.orderNumber, placed.discount, placed.paymentMethod === 'UPI' ? 'UPI' : 'Cash on delivery', placed.deliveryCharge)}><MessageCircle size={16} />{t('Also send it on WhatsApp')}</Button>
          <div className="mt-3 flex flex-wrap justify-center gap-3"><Button to={`/track?order=${encodeURIComponent(placed.orderNumber)}&phone=${encodeURIComponent(placed.form.phone)}`} variant="maroon">{t('Track this order')}</Button><Button to="/shop" variant="maroon">{t('Continue shopping')}</Button></div>
        </div>
      </div>
    );
  }
  if (placed) return <EmptyState emoji="🎉" title="Almost done!" text="Your order details were opened in WhatsApp. Please press Send there. We will confirm your order and delivery." actionLabel="Continue shopping" actionTo="/shop" />;
  if (!items.length) return <EmptyState emoji="🛒" title="Nothing to checkout" text="Your cart is empty." actionLabel="Shop now" actionTo="/shop" />;
  return (
    <div className="container-x section-y">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <CheckoutForm onSubmit={submit} busy={busy} error={error} onPincodeChange={setPincode}>
          {payConfig?.upiEnabled && (
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium">{t('Payment')}</legend>
              {[['COD', 'Cash on delivery'], ['UPI', 'Pay by UPI (GPay, PhonePe, Paytm)']].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2 rounded-lg border border-gold/50 bg-white px-4 py-2.5 text-sm"><input type="radio" name="payment" value={value} checked={method === value} onChange={() => setMethod(value)} />{t(label)}</label>
              ))}
            </fieldset>
          )}
        </CheckoutForm><div className="space-y-3 self-start">{USE_API && <CouponBox subtotal={subtotal} applied={coupon} onApply={setCoupon} onRemove={() => setCoupon(null)} />}<CartSummary discount={coupon?.discount} couponCode={coupon?.code} quote={quote} /></div>
      </div>
    </div>
  );
}