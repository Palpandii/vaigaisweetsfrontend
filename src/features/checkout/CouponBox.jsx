import { useState } from 'react';
import { Tag, X } from 'lucide-react';
import { errorMessage } from '@/services/api';
import { validateCoupon } from '@/services/productService';
import { formatCurrency } from '@/utils/format';
import { useLang } from '@/i18n/LanguageContext';

export default function CouponBox({ subtotal, applied, onApply, onRemove }) {
    const { t } = useLang();
    const [code, setCode] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    const apply = async () => {
        if (!code.trim()) return setError(t('Enter a coupon code.'));
        setBusy(true);
        setError('');
        try {
            onApply(await validateCoupon(code.trim(), subtotal));
            setCode('');
        } catch (e) {
            setError(errorMessage(e));
        } finally {
            setBusy(false);
        }
    };

    if (applied) {
        return (
            <div className="flex items-center justify-between gap-2 rounded-card border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-800">
                <span><Tag size={14} className="mr-1 inline" /><strong>{applied.code}</strong> {t('applied. You save {amount}', { amount: formatCurrency(applied.discount) })}</span>
                <button type="button" aria-label={t('Remove coupon')} onClick={onRemove}><X size={16} /></button>
            </div>
        );
    }
    return (
        <div className="rounded-card bg-ivory p-4">
            <label htmlFor="coupon" className="text-sm font-medium">{t('Have a coupon?')}</label>
            <div className="mt-1 flex gap-2">
                <input id="coupon" value={code} maxLength={30} onChange={(e) => setCode(e.target.value.toUpperCase())} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); apply(); } }}
                    placeholder={t('Enter code')} className="min-w-0 flex-1 rounded-lg border border-gold/50 bg-white px-3 py-2 text-sm uppercase focus:outline-none focus:ring-2 focus:ring-gold" />
                <button type="button" disabled={busy} onClick={apply} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">{busy ? t('Checking…') : t('Apply')}</button>
            </div>
            {error && <p role="alert" className="mt-2 text-xs text-red-600">{error}</p>}
        </div>
    );
}