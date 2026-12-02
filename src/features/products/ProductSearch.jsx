import { Search } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

export default function ProductSearch({ value, onChange }) {
  const { t } = useLang();
  return (
    <label className="flex items-center gap-2 rounded-pill border border-gold/50 bg-white px-4 py-2.5 shadow-card">
      <Search size={16} className="text-maroon" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={t('Search snacks')} aria-label={t('Search products')} className="w-full bg-transparent text-sm focus:outline-none" />
    </label>
  );
}