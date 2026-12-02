import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import SmartImage from '@/components/common/SmartImage';
import { useAsync } from '@/hooks/useAsync';
import { getTestimonials } from '@/services/productService';
import { useLang } from '@/i18n/LanguageContext';

export default function Testimonials() {
  const { t: tr } = useLang();
  const { data } = useAsync(getTestimonials);
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);
  const len = data?.length || 0;
  useEffect(() => {
    if (!len || paused) return undefined;
    const t = setInterval(() => setStart((s) => (s + 1) % len), 5000);
    return () => clearInterval(t);
  }, [len, paused]);
  if (!len) return null;
  const shown = [0, 1, 2].map((n) => data[(start + n) % len]);
  const move = (d) => setStart((s) => (s + d + len) % len);
  const arrow = 'flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon text-white transition hover:bg-maroon-light';
  return (
    <section className="section-y container-x" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <SectionHeading title="What Our Customers Say" subtitle="Real people. Real happiness." />
      <div className="flex items-center gap-3">
        <button aria-label={tr('Previous testimonials')} className={arrow} onClick={() => move(-1)}><ChevronLeft size={18} /></button>
        <div className="grid flex-1 gap-4 md:grid-cols-3">
          {shown.map((t, n) => (
            <motion.figure key={`${t.id}-${start}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className={`rounded-card border border-gold/20 bg-white p-5 shadow-card ${n > 0 ? 'hidden md:block' : ''}`}>
              <div className="flex items-center gap-3">
                <SmartImage src={`/images/testimonials/${t.id}.jpg`} alt={t.name} emoji={t.name[0]} className="h-12 w-12 rounded-full font-display !text-lg ring-2 ring-gold/60" />
                <figcaption><span className="block text-sm font-semibold text-maroon-dark">{t.name}</span>
                  <span className="flex" aria-label={tr('{n} stars', { n: t.rating })}>{Array.from({ length: t.rating }, (_, k) => <Star key={k} size={13} className="fill-gold text-gold" />)}</span></figcaption>
              </div>
              <blockquote className="mt-3 flex gap-2 text-sm"><Quote size={14} className="mt-1 shrink-0 text-gold" />{t.text}</blockquote>
            </motion.figure>
          ))}
        </div>
        <button aria-label={tr('Next testimonials')} className={arrow} onClick={() => move(1)}><ChevronRight size={18} /></button>
      </div>
    </section>
  );
}