import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

export default function Breadcrumb({ items }) {
  const { t } = useLang();
  return (
    <nav aria-label={t('Breadcrumb')} className="mb-6 flex flex-wrap items-center gap-1 text-sm text-brown/70">
      {items.map((it, i) => (
        <span key={it.label} className="flex items-center gap-1">
          {it.to ? <Link to={it.to} className="hover:text-maroon">{t(it.label)}</Link> : <span className="font-medium text-maroon">{t(it.label)}</span>}
          {i < items.length - 1 && <ChevronRight size={14} />}
        </span>
      ))}
    </nav>
  );
}