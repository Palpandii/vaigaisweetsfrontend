import { useState } from 'react';
import SmartImage from '@/components/common/SmartImage';
import { useLang } from '@/i18n/LanguageContext';

/** Main photo plus any extra photos the owner uploaded. Works for products with no photo at all (shows the emoji). */
export default function ProductGallery({ product }) {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const views = [product.image, ...(product.gallery || [])].filter(Boolean);
  const current = views.length ? views[Math.min(active, views.length - 1)] : null;
  return (
    <div>
      <SmartImage src={current} alt={t(product.name)} emoji={product.emoji} className="aspect-square w-full rounded-card shadow-card" />
      {views.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {views.map((v, i) => (
            <button key={v} type="button" aria-label={t('View image {n}', { n: i + 1 })} aria-pressed={i === active} onClick={() => setActive(i)}
              className={`overflow-hidden rounded-lg ring-2 transition ${i === active ? 'ring-gold' : 'ring-transparent'}`}>
              <SmartImage src={v} alt="" emoji={product.emoji} className="aspect-square w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}