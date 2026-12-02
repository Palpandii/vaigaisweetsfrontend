import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCart } from '@/hooks/useCart';
import { stockState } from '@/utils/stock';
import { Check, PackageSearch } from 'lucide-react';
import Breadcrumb from '@/components/common/Breadcrumb';
import Button from '@/components/ui/Button';
import UpiPayment from '@/features/payment/UpiPayment';
import { useAsync } from '@/hooks/useAsync';
import { SITE } from '@/constants/site';
import { USE_API, errorMessage } from '@/services/api';
import { getPaymentConfig, getProducts, trackOrder } from '@/services/productService';
import { formatCurrency, formatDateTime } from '@/utils/format';
import { paymentText } from '@/utils/upi';
import { useLang } from '@/i18n/LanguageContext';

const STEPS = [['NEW', 'Order placed'], ['CONFIRMED', 'Confirmed'], ['PREPARING', 'Being prepared'], ['OUT_FOR_DELIVERY', 'Out for delivery'], ['DELIVERED', 'Delivered']];
const input = 'mt-1 w-full rounded-lg border border-gold/50 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold';

export default function TrackOrder() {
    const { t } = useLang();
    const [params] = useSearchParams();
    const [number, setNumber] = useState(params.get('order') || '');
    const [phone, setPhone] = useState(params.get('phone') || '');
    const [order, setOrder] = useState(null);
    const [orderPhone, setOrderPhone] = useState('');
    const { addItem } = useCart();
    const [reorderMsg, setReorderMsg] = useState('');
    const { data: payConfig } = useAsync(getPaymentConfig);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const submit = async (e) => {
        e.preventDefault();
        if (!number.trim()) return setError(t('Enter your order number, for example VS20261130-1234.'));
        if (!/^[6-9]\d{9}$/.test(phone.trim())) return setError(t('Enter the 10-digit mobile number you ordered with.'));
        setBusy(true);
        setError('');
        setOrder(null);
        try {
            setOrder(await trackOrder(number.trim(), phone.trim()));
            setOrderPhone(phone.trim());
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    const reorder = async () => {
        setReorderMsg('');
        try {
            const all = await getProducts();
            let added = 0;
            let skipped = 0;
            order.items.forEach((i) => {
                const p = all.find((x) => x.id === i.productId);
                const st = p ? stockState(p) : null;
                if (!p || st.out) { skipped += 1; return; }
                addItem(p, Math.min(i.quantity, st.max));
                added += 1;
            });
            if (skipped) setReorderMsg(added ? t('{n} item(s) are not available right now and were left out.', { n: skipped }) : t('Sorry, these items are not available right now.'));
        } catch (err) {
            setReorderMsg(errorMessage(err));
        }
    };

    const current = order ? STEPS.findIndex(([s]) => s === order.status) : -1;
    return (
        <div className="container-x section-y">
            <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Track order' }]} />
            <div className="mx-auto max-w-xl">
                <h1 className="flex items-center gap-2 text-2xl font-bold text-maroon-dark"><PackageSearch /> {t('Track your order')}</h1>
                {!USE_API ? (
                    <p className="mt-4 rounded-card bg-ivory p-4 text-sm">{t('Online order tracking is not switched on yet. Please call us on')} <a className="font-semibold text-maroon underline" href={SITE.phoneHref}>{SITE.phone}</a> {t('to check your order.')}</p>
                ) : (
                    <form noValidate onSubmit={submit} className="mt-4 space-y-4">
                        <label className="block text-sm font-medium">{t('Order number')}<input className={input} value={number} onChange={(e) => setNumber(e.target.value)} placeholder="VS20261130-1234" autoCapitalize="characters" /></label>
                        <label className="block text-sm font-medium">{t('Mobile number')}<input className={input} type="tel" inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t('10-digit number used for the order')} /></label>
                        {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}
                        <Button type="submit" variant="maroon" size="lg" disabled={busy} className="w-full">{busy ? t('Checking…') : t('Track order')}</Button>
                    </form>
                )}

                {order && order.status !== 'CANCELLED' && order.paymentMethod === 'UPI' && ['PENDING', 'FAILED'].includes(order.paymentStatus) && payConfig?.upiEnabled && (
                    <div className="mt-6"><UpiPayment orderNumber={order.orderNumber} phone={orderPhone} amount={order.total} config={payConfig} onSubmitted={(t) => setOrder(t)} /></div>
                )}
                {order && (
                    <section className="mt-8 rounded-card bg-white p-5 shadow-card" aria-live="polite">
                        <p className="text-sm text-brown/70">{t('Order')} <strong className="text-maroon-dark">{order.orderNumber}</strong> · {t('placed')} {formatDateTime(order.createdAt)}</p>
                        {order.status === 'CANCELLED' ? (
                            <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{t('This order was cancelled. Please call us on {phone} if you have questions.', { phone: SITE.phone })}</p>
                        ) : (
                            <ol className="mt-5 space-y-4">
                                {STEPS.map(([key, label], i) => {
                                    const done = i <= current;
                                    return (
                                        <li key={key} className="flex items-center gap-3">
                                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${done ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>{done ? <Check size={14} /> : i + 1}</span>
                                            <span className={`text-sm ${i === current ? 'font-bold text-maroon-dark' : done ? 'text-brown' : 'text-brown/50'}`}>{t(label)}{i === current && ` ${t('(current)')}`}</span>
                                        </li>
                                    );
                                })}
                            </ol>
                        )}
                        <ul className="mt-6 divide-y divide-gold/20 border-t border-gold/30 text-sm">
                            {order.items.map((i) => <li key={i.productId} className="flex justify-between py-2"><span>{t(i.name)} × {i.quantity} kg</span><span>{formatCurrency(i.lineTotal)}</span></li>)}
                        </ul>
                        {Number(order.discount) > 0 && <p className="flex justify-between border-t border-gold/30 pt-2 text-sm text-green-700"><span>{t('Discount')}{order.couponCode ? ` (${order.couponCode})` : ''}</span><span>-{formatCurrency(order.discount)}</span></p>}
                        {Number(order.deliveryCharge) > 0 && <p className="flex justify-between pt-1 text-sm"><span>{t('Delivery')}</span><span>{formatCurrency(order.deliveryCharge)}</span></p>}
                        <p className="mt-1 flex justify-between border-t border-gold/30 pt-2 font-bold text-maroon-dark"><span>{t('Total')}</span><span>{formatCurrency(order.total)}</span></p>
                        <p className="mt-4 rounded-lg bg-ivory px-4 py-3 text-sm">{t(paymentText(order.paymentMethod, order.paymentStatus))}</p>
                        <button type="button" onClick={reorder} className="mt-4 w-full rounded-pill border border-maroon px-5 py-2.5 text-sm font-semibold text-maroon hover:bg-maroon hover:text-white">{t('Order these items again')}</button>
                        {reorderMsg && <p role="status" className="mt-2 text-xs text-red-600">{reorderMsg}</p>}
                    </section>
                )}
            </div>
        </div>
    );
}