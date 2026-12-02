import { useCategories } from '@/hooks/useCategories';
import { useLang } from '@/i18n/LanguageContext';

export default function ProductFilter({ value, onChange }) {
  const { t } = useLang();
  const { categories } = useCategories();
  const chip = (active) => `whitespace-nowrap rounded-pill px-4 py-2 text-sm font-medium transition ${active ? 'bg-maroon text-gold-light' : 'bg-white text-brown shadow-card hover:bg-ivory'}`;
  return (
    <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label={t('Filter by category')}>
      <button className={chip(!value)} onClick={() => onChange('')}>{t('All')}</button>
      {categories.map((c) => <button key={c.slug} className={chip(value === c.slug)} aria-pressed={value === c.slug} onClick={() => onChange(c.slug)}>{t(c.name)}</button>)}
    </div>
  );
}