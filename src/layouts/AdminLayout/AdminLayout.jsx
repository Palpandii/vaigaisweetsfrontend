import { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import { GalleryHorizontal, Truck, LayoutDashboard, TicketPercent, LogOut, Menu, Package, ShoppingBag, Star, Tags, Users, X, ExternalLink } from 'lucide-react';
import { useAdminAuth } from '@/context/AdminAuthContext';

const nav = [
  ['/admin', 'Dashboard', LayoutDashboard], ['/admin/products', 'Products', Package], ['/admin/categories', 'Categories', Tags], ['/admin/banners', 'Banners', GalleryHorizontal], ['/admin/coupons', 'Coupons', TicketPercent], ['/admin/delivery', 'Delivery', Truck],
  ['/admin/orders', 'Orders', ShoppingBag], ['/admin/customers', 'Customers', Users], ['/admin/reviews', 'Reviews', Star],
];

export default function AdminLayout() {
  const { user, logout } = useAdminAuth();
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [loc.pathname]);

  useEffect(() => {
    document.title = 'Admin · Vaigai Snacks';
  }, []);

  if (!user) return <Navigate to="/admin/login" replace state={{ from: loc.pathname }} />;

  const link = ({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-gold text-maroon-dark' : 'text-white/85 hover:bg-white/10'}`;
  return (
    <div className="min-h-screen bg-cream lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-maroon-dark p-4 text-white transition-transform lg:static lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-6 flex items-center justify-between"><span className="font-display text-xl font-bold text-gold-light">Vaigai Admin</span><button className="lg:hidden" aria-label="Close menu" onClick={() => setOpen(false)}><X /></button></div>
        <nav aria-label="Admin" className="space-y-1">{nav.map(([to, label, Icon]) => <NavLink key={to} to={to} end={to === '/admin'} className={link}><Icon size={18} />{label}</NavLink>)}</nav>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="min-w-0">
        <header className="flex items-center justify-between gap-3 border-b border-gold/30 bg-white px-4 py-3">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
          <span className="hidden truncate text-sm text-brown/70 sm:block">{user.email}</span>
          <div className="ml-auto flex items-center gap-3 text-sm">
            <Link to="/" target="_blank" className="flex items-center gap-1 text-maroon hover:underline"><ExternalLink size={14} />View site</Link>
            <button onClick={logout} className="flex items-center gap-1 rounded-lg border border-gold/60 px-3 py-1.5 font-medium text-maroon hover:bg-gold/20"><LogOut size={14} />Logout</button>
          </div>
        </header>
        <main className="p-4 sm:p-6"><Outlet /></main>
      </div>
    </div>
  );
}