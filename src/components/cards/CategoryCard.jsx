import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import { shopCategoryPath } from '@/constants/routes';
import { useLang } from '@/i18n/LanguageContext';

export default function CategoryCard({ category }) {
  const { t } = useLang();
  return (
    <Link to={shopCategoryPath(category.slug)} className="group relative flex flex-col overflow-hidden rounded-card bg-ivory p-2 shadow-card sm:p-3 transition duration-base hover:-translate-y-1 hover:shadow-lift">
      <SmartImage src={category.image || `/images/categories/${category.slug}.jpg`} alt={t(category.name)} emoji={category.emoji} className="h-24 w-full sm:h-36 rounded-lg transition duration-slow group-hover:scale-105" />
      <div className="mt-2 flex items-center justify-between gap-1 sm:mt-3 sm:gap-2">
        <span className="font-display text-xs font-semibold sm:text-sm leading-tight text-maroon-dark">{t(category.name)}</span>
        <span className="flex h-6 w-6 shrink-0 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-maroon text-white transition group-hover:bg-gold group-hover:text-maroon-dark"><ArrowRight size={14} /></span>
      </div>
    </Link>
  );
}