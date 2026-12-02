import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Scale, MessageCircle, MapPin, ShoppingCart, ArrowRight } from 'lucide-react';
import FloatingOrnament from '@/components/animations/FloatingOrnament';
import Button from '@/components/ui/Button';
import SmartImage from '@/components/common/SmartImage';
import { useAsync } from '@/hooks/useAsync';
import { getBanners } from '@/services/productService';
import { heroSlides } from '@/services/mockData';
import { useLang } from '@/i18n/LanguageContext';

const perks = [[Scale, 'Sold per 1 kg'], [MessageCircle, 'Order on WhatsApp or phone'], [MapPin, 'Ponnamaravathy, Pudukkottai']];
const arrow = 'flex h-9 w-9 items-center justify-center rounded-full border border-gold text-gold-light transition hover:bg-gold hover:text-maroon-dark';

export default function HeroCarousel() {
  const { t } = useLang();
  const { data, loading } = useAsync(getBanners);
  const slides = useMemo(() => {
    const list = (data || []).filter((b) => b.placement === 'HERO');
    return list.length ? list : heroSlides;
  }, [data]);
  const [i, setI] = useState(0);
  const go = (n) => setI((n + slides.length) % slides.length);
  useEffect(() => {
    if (slides.length < 2) return undefined;
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 40]);
  if (loading) return <section aria-busy className="min-h-[28rem] rounded-b-xl2 bg-maroon-dark sm:min-h-[26rem] md:min-h-[30rem]" />;
  const s = slides[i % slides.length];

  return (
    <section className="relative isolate overflow-hidden rounded-b-xl2 border-b-2 border-gold/50 bg-maroon-dark" aria-roledescription="carousel" aria-label={t('Featured snacks')}>
      <AnimatePresence mode="wait">
        <motion.div key={s.id} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} style={{ y }} className="absolute inset-y-0 right-0 -z-10 w-full md:w-[64%]">
          <SmartImage src={s.image} alt={t(s.title)} emoji={s.emoji} className="h-full w-full !text-[7rem] md:!text-[11rem]" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-maroon-dark/90 via-maroon-dark/85 to-maroon-dark/95 md:bg-transparent md:bg-gradient-to-r md:from-maroon-dark md:via-maroon-dark/40 md:to-transparent" />
        </motion.div>
      </AnimatePresence>
      <FloatingOrnament className="left-[48%] top-8 hidden md:block" />
      <div className="container-x flex min-h-[28rem] flex-col justify-center py-10 sm:min-h-[26rem] sm:py-12 md:min-h-[30rem]">
        <AnimatePresence mode="wait">
          <motion.div key={s.id} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.45 }} className="max-w-xl">
            <p className="mb-3 text-[10px] font-medium tracking-[0.22em] text-gold-light sm:text-xs sm:tracking-[0.25em]">{t('TRADITIONAL TASTE • VAIGAI SNACKS')}</p>
            <h1 className="text-[2.1rem] font-bold leading-[1.1] text-white sm:text-5xl md:text-display-xl">{t(s.title)}<br /><span className="text-gold-light">{t(s.accent)}</span></h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/90 sm:text-base">{t(s.text)}</p>
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap">
              <Button to="/shop" className="w-full sm:w-auto"><ShoppingCart size={16} />{t('Order Now')}<ArrowRight size={14} /></Button>
              <Button to="/categories" variant="outline" className="w-full sm:w-auto">{t('Explore Menu')}<ArrowRight size={14} /></Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="container-x flex flex-col gap-5 pb-7 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <ul className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
          {perks.map(([I, label]) => (
            <li key={label} className="flex items-center gap-2 text-[11px] text-white/90 sm:text-xs">
              <I className="h-4 w-4 shrink-0 text-gold sm:h-[22px] sm:w-[22px]" />{t(label)}
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <div className="flex gap-2">{slides.length > 1 && slides.map((x, n) => <button key={x.id} aria-label={t('Show slide {n}', { n: n + 1 })} aria-current={n === i} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? 'w-6 bg-gold' : 'w-2 bg-white/50'}`} />)}</div>
          {slides.length > 1 && <div className="flex gap-2"><button aria-label={t('Previous slide')} className={arrow} onClick={() => go(i - 1)}><ChevronLeft size={18} /></button>
            <button aria-label={t('Next slide')} className={arrow} onClick={() => go(i + 1)}><ChevronRight size={18} /></button></div>}
        </div>
      </div>
    </section>
  );
}