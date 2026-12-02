import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './Logo';
import LanguageSwitcher from '@/components/common/LanguageSwitcher';
import { useLang } from '@/i18n/LanguageContext';
import { NAV_LINKS } from '@/constants/site';
import { categories } from '@/services/mockData';
import { shopCategoryPath } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';

const iconBtn = 'relative flex h-11 w-11 items-center justify-center rounded-full text-gold-light transition hover:bg-white/10 active:scale-95 sm:h-10 sm:w-10';
const Count = ({ n }) => n > 0 && <motion.span key={n} initial={{ scale: 1.8 }} animate={{ scale: 1 }} className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">{n}</motion.span>;

export default function Navbar({ onMenu }) {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const { t } = useLang();
  const { count, setDrawerOpen } = useCart();
  const { ids } = useWishlist();
  const submit = (e) => { e.preventDefault(); navigate(`/shop?q=${encodeURIComponent(q)}`); };

  return (
    <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[72px]">
      <Logo />
      <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
        {NAV_LINKS.map((l) => l.dropdown ? (
          <div key={l.label} className="group relative">
            <Link to={l.to} className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-gold-light">{t(l.label)}<ChevronDown size={14} /></Link>
            <ul className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-card bg-cream p-2 opacity-0 shadow-lift transition duration-base group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              {categories.map((c) => <li key={c.slug}><Link to={shopCategoryPath(c.slug)} className="block rounded-lg px-3 py-2 text-sm text-brown hover:bg-ivory hover:text-maroon">{c.name}</Link></li>)}
            </ul>
          </div>
        ) : (
          <NavLink key={l.label} to={l.to} end={l.to === '/'} className={({ isActive }) => `border-b-2 pb-1 text-sm font-medium transition ${isActive ? 'border-gold text-gold-light' : 'border-transparent text-white/90 hover:text-gold-light'}`}>{t(l.label)}</NavLink>
        ))}
      </nav>
      <div className="flex items-center gap-0.5 sm:gap-1">
        <div className="hidden lg:block">
          <LanguageSwitcher />
        </div>
        <form onSubmit={submit} role="search" className="hidden items-center rounded-pill bg-white/10 px-4 py-2 md:flex">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Search for snacks...')} aria-label={t('Search products')} className="w-44 bg-transparent text-xs text-white placeholder:text-white/60 focus:outline-none" />
          <button aria-label={t('Search')} className="text-gold-light"><Search size={16} /></button>
        </form>
        <Link to="/shop?wishlist=1" aria-label="Wishlist" className={iconBtn}><Heart size={22} /><Count n={ids.length} /></Link>
        <button aria-label="Open cart" onClick={() => setDrawerOpen(true)} className={iconBtn}><ShoppingCart size={22} /><Count n={count} /></button>
        <button aria-label="Open menu" onClick={onMenu} className={`${iconBtn} lg:hidden`}><Menu size={24} /></button>
      </div>
    </div>
  );
}