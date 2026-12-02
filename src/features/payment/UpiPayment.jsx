import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Smartphone } from 'lucide-react';
import { errorMessage } from '@/services/api';
import { submitPayment } from '@/services/productService';
import { formatCurrency } from '@/utils/format';
import { upiLink } from '@/utils/upi';
import { useLang } from '@/i18n/LanguageContext';

/** Shows the QR code and UPI link for an order, then collects the 12-digit UPI reference after the customer pays. */
export default function UpiPayment({ orderNumber, phone, amount, config, onSubmitted }) {
    const { t } = useLang();
    const link = upiLink({ id: config.upiId, name: config.payeeName, amount, note: `Order ${orderNumber}` });
    const [qr, setQr] = useState('');
    const [reference, setReference] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        let live = true;
        QRCode.toDataURL(link, { width: 240, margin: 1 }).then((url) => live && setQr(url)).catch(() => { });
        return () => { live = false; };
    }, [link]);

    const copy = async () => {
        try { await navigator.clipboard.writeText(config.upiId); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
    };

    const submit = async (e) => {
        e.preventDefault();
        if (!/^\d{12}$/.test(reference.trim())) return setError(t('Enter the 12-digit UPI reference (UTR) number shown in your payment app.'));
        setBusy(true);
        setError('');
        try {
            onSubmitted(await submitPayment(orderNumber, phone, reference.trim()));
        } catch (err) {
            setError(errorMessage(err));
        } finally {
            setBusy(false);
        }
    };

    return (
        <section className="rounded-card bg-white p-5 text-center shadow-card" aria-label={t('Pay with UPI')}>
            <h2 className="text-lg font-bold text-maroon-dark">{t('Pay {amount} by UPI', { amount: formatCurrency(amount) })}</h2>
            <p className="mt-1 text-sm text-brown/80">{t('Scan with any UPI app, or tap the button on your phone.')}</p>
            {qr && <img src={qr} alt={t('UPI QR code to pay {amount}', { amount: formatCurrency(amount) })} width="240" height="240" className="mx-auto mt-3 rounded-lg border border-gold/40" />}
            <a href={link} className="mt-3 inline-flex items-center gap-2 rounded-pill bg-maroon px-5 py-2.5 text-sm font-semibold text-white hover:bg-maroon-light"><Smartphone size={16} />{t('Pay with UPI app')}</a>
            <p className="mt-3 text-sm">{t('UPI ID:')} <strong className="break-all">{config.upiId}</strong>
                <button type="button" onClick={copy} className="ml-2 inline-flex items-center gap-1 rounded border border-gold/50 px-2 py-0.5 text-xs">{copied ? <><Check size={12} />{t('Copied')}</> : <><Copy size={12} />{t('Copy')}</>}</button></p>
            <p className="mt-1 text-xs text-brown/70">{t('Payee:')} {config.payeeName}. {t('The amount and order number are filled in for you.')}</p>
            <form noValidate onSubmit={submit} className="mt-5 border-t border-gold/30 pt-4 text-left">
                <label htmlFor="upi-ref" className="text-sm font-medium">{t('After paying, enter the 12-digit UPI reference (UTR)')}</label>
                <input id="upi-ref" inputMode="numeric" maxLength={12} value={reference} onChange={(e) => setReference(e.target.value.replace(/\D/g, ''))} placeholder="123456789012" aria-invalid={!!error}
                    className="mt-1 w-full rounded-lg border border-gold/50 bg-white px-4 py-2.5 tracking-widest focus:outline-none focus:ring-2 focus:ring-gold" />
                <p className="mt-1 text-xs text-brown/70">{t('You can find it in your payment app under the payment details (it may be called UTR or Ref No).')}</p>
                {error && <p role="alert" className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
                <button type="submit" disabled={busy} className="mt-3 w-full rounded-pill bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50">{busy ? t('Sending…') : t('I have paid')}</button>
            </form>
        </section>
    );
}