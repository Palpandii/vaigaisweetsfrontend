import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import SmartImage from '@/components/common/SmartImage';
import FloatingOrnament from '@/components/animations/FloatingOrnament';
import FadeIn from '@/components/animations/FadeIn';
import { useAsync } from '@/hooks/useAsync';
import { useProducts } from '@/hooks/useProducts';
import { getBanners } from '@/services/productService';
import { promoBanner } from '@/services/mockData';
import { formatCurrency } from '@/utils/format';
import { useLang } from '@/i18n/LanguageContext';

export default function GiftBanner() {
  const { t } = useLang();
  const { data, loading } = useAsync(getBanners);
  const { data: products } = useProducts();
  if (loading) return null;
  const promo = data ? data.find((b) => b.placement === 'PROMO') : promoBanner;
  if (!promo) return null;
  const from = products?.length ? Math.min(...products.map((x) => x.price)) : null;
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark">
      <FloatingOrnament className="left-8 top-6" /><FloatingOrnament className="bottom-6 right-1/3" delay={1.2} size={22} />
      <FadeIn className="container-x grid items-center gap-6 pb-14 pt-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-gold-light md:text-display-lg">{t(promo.title)}</h2>
          {promo.text && <p className="mt-3 max-w-sm text-white/90">{t(promo.text)}</p>}
          <Button to="/shop" className="mt-6">{t('Shop All Snacks')} <ArrowRight size={14} /></Button>
        </div>
        <div className="relative">
          <SmartImage src={promo.image} alt={t(promo.title)} emoji={promo.emoji || '🍘'} className="aspect-[16/8] w-full rounded-card ring-2 ring-gold/50" />
          {from !== null && <span className="absolute right-4 top-4 rounded-full border border-gold bg-maroon-dark/80 px-4 py-3 text-center font-display text-sm italic text-gold-light">{t('From')}<br />{formatCurrency(from)} {t('/ kg')}</span>}
        </div>
      </FadeIn>
    </section>
  );
}