import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import Logo from '@/components/layout/Logo';
import { NAV_LINKS } from '@/constants/site';
import { useLang } from '@/i18n/LanguageContext';

export default function MobileNavigation({ open, onClose }) {
  const { t } = useLang();
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const submit = (e) => { e.preventDefault(); navigate(`/shop?q=${encodeURIComponent(q)}`); onClose(); };
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col bg-maroon-dark p-6" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.3 }} aria-label={t('Mobile menu')}>
            <div className="mb-8 flex items-center justify-between"><Logo /><button aria-label={t('Close menu')} onClick={onClose} className="text-gold-light"><X /></button></div>
            <form onSubmit={submit} role="search" className="mb-4 flex items-center rounded-pill bg-white/10 px-4 py-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search snacks...')} aria-label={t('Search products')} className="flex-1 bg-transparent text-sm text-white placeholder:text-white/60 focus:outline-none" /><button aria-label={t('Search')} className="text-gold-light"><Search size={16} /></button></form>
            <LanguageSwitcher className="mb-4 self-start" />
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((l) => (
                <NavLink key={l.label} to={l.to} end={l.to === '/'} onClick={onClose} className={({ isActive }) => `rounded-lg px-4 py-3 text-base font-medium ${isActive ? 'bg-white/10 text-gold-light' : 'text-white/90'}`}>{t(l.label)}</NavLink>
              ))}
            </nav>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}