import { Link } from 'react-router-dom';
import { BadgeCheck, Instagram, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import { SITE } from '@/constants/site';
import { useCategories } from '@/hooks/useCategories';
import { shopCategoryPath } from '@/constants/routes';
import { quickOrder } from '@/utils/whatsapp';
import { useLang } from '@/i18n/LanguageContext';

const quick = [['Home', '/'], ['Shop', '/shop'], ['About Us', '/about'], ['Contact', '/contact']];
const head = 'mb-4 font-display text-lg font-semibold text-gold-light';
const soc = 'flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 text-gold-light transition hover:bg-gold hover:text-maroon-dark';
const link = 'text-sm text-white/80 transition hover:text-gold-light';

export default function Footer() {
  const { t } = useLang();
  const { categories } = useCategories();
  return (
    <footer className="border-t-2 border-gold/60 bg-gradient-to-b from-maroon to-maroon-dark text-white">
      <div className="container-x grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr_1fr]">
        <div className="lg:col-span-1"><Logo size="lg" /><p className="mt-4 font-display text-gold-light">{t(SITE.slogan)}</p></div>
        <div><h3 className={head}>{t('Quick Links')}</h3><ul className="space-y-2">{quick.map(([l, to]) => <li key={l}><Link className={link} to={to}>{t(l)}</Link></li>)}</ul></div>
        <div><h3 className={head}>{t('Categories')}</h3><ul className="space-y-2">{categories.map((c) => <li key={c.slug}><Link className={link} to={shopCategoryPath(c.slug)}>{t(c.name)}</Link></li>)}</ul></div>
        <div><h3 className={head}>{t('Contact Us')}</h3>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-2"><Phone size={16} className="shrink-0 text-gold" /><a href={SITE.phoneHref} className="hover:text-gold-light">{SITE.phone}</a></li>
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" />{SITE.address}</li>
            <li className="flex gap-2"><BadgeCheck size={16} className="mt-0.5 shrink-0 text-gold" /><span>{t('FSSAI Reg. No.')}: <span className="font-semibold tracking-wide text-gold-light">{SITE.fssai}</span></span></li>
          </ul></div>
        <div><h3 className={head}>{t('Connect')}</h3>
          <div className="flex flex-wrap gap-3">
            <button type="button" aria-label={t('Order on WhatsApp')} onClick={quickOrder} className={soc}><MessageCircle size={18} /></button>
            <a aria-label={t('Call us')} href={SITE.phoneHref} className={soc}><Phone size={18} /></a>
            <a aria-label={t('Instagram')} target="_blank" rel="noreferrer" href={SITE.instagram} className={soc}><Instagram size={18} /></a>
            <a aria-label={t('View on map')} target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`} className={soc}><MapPin size={18} /></a>
          </div>
          <Link
            to="/admin/login"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-sm font-medium text-gold-light transition hover:bg-gold hover:text-maroon-dark"
          >
            <ShieldCheck size={16} aria-hidden />
            {t('Admin')}
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">© {new Date().getFullYear()} {SITE.name}. {t('All rights reserved.')}<span className="mx-2">|</span><Link to="/privacy" className="hover:text-gold-light">{t('Privacy Policy')}</Link><span className="mx-2">|</span><Link to="/terms" className="hover:text-gold-light">{t('Terms & Conditions')}</Link><p className="mt-1">{t('Developed by')} <span className="font-semibold text-gold-light">Leno Tech</span></p></div>
    </footer>
  );
}