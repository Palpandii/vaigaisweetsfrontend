import { SORT_OPTIONS } from '@/constants/site';
import { useLang } from '@/i18n/LanguageContext';

export default function ProductSort({ value, onChange }) {
  const { t } = useLang();
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={t('Sort products')} className="rounded-pill border border-gold/50 bg-white px-4 py-2.5 text-sm shadow-card focus:outline-none">
      {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{t(o.label)}</option>)}
    </select>
  );
}