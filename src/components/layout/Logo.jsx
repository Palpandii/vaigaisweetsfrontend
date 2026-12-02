import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';
import { SITE } from '@/constants/site';

export default function Logo({ size = 'md' }) {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label={`${SITE.name} home`}>
      <Cookie className="text-gold" size={size === 'lg' ? 44 : 34} aria-hidden />
      <span className="leading-none">
        <span className={`block font-display font-bold text-gold-light ${size === 'lg' ? 'text-3xl' : 'text-xl md:text-2xl'}`}>{SITE.name}</span>
        <span className="mt-1 block text-[9px] tracking-[0.3em] text-gold">{SITE.tagline.toUpperCase()}</span>
      </span>
    </Link>
  );
}
