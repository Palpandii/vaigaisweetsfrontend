import { Heart } from 'lucide-react';
import { useWishlist } from '@/hooks/useWishlist';
import { useLang } from '@/i18n/LanguageContext';

export default function WishlistButton({ id, className = '' }) {
  const { t } = useLang();
  const { has, toggle } = useWishlist();
  const on = has(id);
  return (
    <button type="button" aria-pressed={on} aria-label={on ? t('Remove from wishlist') : t('Add to wishlist')} onClick={() => toggle(id)} className={`flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow transition hover:scale-110 ${className}`}>
      <Heart size={16} className={on ? 'fill-red-600 text-red-600' : 'text-maroon'} />
    </button>
  );
}