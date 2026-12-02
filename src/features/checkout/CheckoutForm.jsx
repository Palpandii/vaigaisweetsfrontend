import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { USE_API } from '@/services/api';
import { useLang } from '@/i18n/LanguageContext';

const fields = [['name', 'Full name', 'text'], ['phone', 'Mobile number', 'tel'], ['email', 'Email (optional)', 'email'], ['address', 'Delivery address', 'text'], ['pincode', 'Pincode', 'text']];
const rules = {
  name: (v) => v.trim().length >= 2 || 'Enter your full name',
  phone: (v) => /^[6-9]\d{9}$/.test(v) || 'Enter a valid 10-digit mobile number',
  email: (v) => !v || /^\S+@\S+\.\S+$/.test(v) || 'Enter a valid email address',
  address: (v) => v.trim().length >= 10 || 'Enter your full delivery address',
  pincode: (v) => /^\d{6}$/.test(v) || 'Enter a 6-digit pincode',
};

export default function CheckoutForm({ onSubmit, busy = false, error = '', children = null, onPincodeChange }) {
  const { t } = useLang();
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const run = (cb) => {
    const errs = {};
    Object.keys(rules).forEach((k) => { const r = rules[k](form[k] || ''); if (r !== true) errs[k] = r; });
    setErrors(errs);
    if (!Object.keys(errs).length) cb(form);
  };
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); run(onSubmit); }} className="space-y-4">
      {fields.map(([k, label, type]) => (
        <label key={k} className="block text-sm font-medium">{t(label)}
          <input type={type} value={form[k] || ''} aria-invalid={!!errors[k]} onChange={(e) => { setForm({ ...form, [k]: e.target.value }); if (k === 'pincode') onPincodeChange?.(e.target.value.trim()); }} className={`mt-1 w-full rounded-lg border bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold ${errors[k] ? 'border-red-500' : 'border-gold/50'}`} />
          {errors[k] && <span role="alert" className="text-xs text-red-600">{t(errors[k])}</span>}
        </label>
      ))}
      {children}
      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={busy} variant="green" size="lg" className="w-full"><MessageCircle size={18} />{busy ? t('Placing order…') : USE_API ? t('Place Order') : t('Send Order on WhatsApp')}</Button>
    </form>
  );
}