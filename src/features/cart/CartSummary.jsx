import { formatCurrency } from '@/utils/format';
import { useCart } from '@/hooks/useCart';
import { useLang } from '@/i18n/LanguageContext';

export default function CartSummary({ discount = 0, couponCode = '', quote = null }) {
  const { t } = useLang();
  const { subtotal, shipping } = useCart();
  const row = 'flex justify-between text-sm';
  const off = Math.min(Number(discount) || 0, subtotal);
  const known = Boolean(quote?.configured);
  const delivery = known ? Number(quote.charge) : shipping;
  const toFree = known && delivery > 0 && quote.freeAbove ? Math.max(0, Number(quote.freeAbove) - (subtotal - off)) : 0;
  return (
    <div className="space-y-2 rounded-card bg-ivory p-4">
      <div className={row}><span>{t('Subtotal')}</span><span>{formatCurrency(subtotal)}</span></div>
      <div className={row}><span>{t('Delivery')}</span><span>{known ? (delivery === 0 ? t('Free') : formatCurrency(delivery)) : shipping ? formatCurrency(shipping) : t('Confirmed on WhatsApp')}</span></div>
      {toFree > 0 && <p className="text-xs text-green-700">{t('Add {amount} more for free delivery', { amount: formatCurrency(toFree) })}</p>}
      {off > 0 && <div className={`${row} text-green-700`}><span>{t('Discount')}{couponCode ? ` (${couponCode})` : ''}</span><span>-{formatCurrency(off)}</span></div>}
      <div className="flex justify-between border-t border-gold/40 pt-2 text-lg font-bold text-maroon-dark"><span>{t('Total')}</span><span>{formatCurrency(subtotal - off + delivery)}</span></div>
    </div>
  );
}