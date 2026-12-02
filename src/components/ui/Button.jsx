import { Link } from 'react-router-dom';

const variants = {
  gold: 'bg-gold text-maroon-dark hover:bg-gold-light shadow-gold',
  maroon: 'bg-maroon text-white hover:bg-maroon-light',
  outline: 'border border-gold text-gold-light hover:bg-gold hover:text-maroon-dark',
  green: 'bg-[#1fa855] text-white hover:bg-[#188a45]',
};
const sizes = { sm: 'px-3 py-2 text-xs', md: 'px-6 py-3 text-sm', lg: 'px-8 py-3.5 text-base' };

export default function Button({ to, href, variant = 'gold', size = 'md', className = '', children, ...props }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition duration-base active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`;
  if (href) return <a href={href} className={cls} {...props}>{children}</a>;
  return to ? <Link to={to} className={cls} {...props}>{children}</Link> : <button className={cls} {...props}>{children}</button>;
}