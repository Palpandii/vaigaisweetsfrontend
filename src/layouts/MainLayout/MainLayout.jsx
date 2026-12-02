import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';
import PageTransition from '@/components/animations/PageTransition';
import CartDrawer from '@/features/cart/CartDrawer';
import FloatingWhatsApp from '@/components/common/FloatingWhatsApp';

export default function MainLayout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense fallback={<div className="py-32 text-center text-maroon">Loading…</div>}>
          <AnimatePresence mode="wait"><PageTransition key={pathname}><Outlet /></PageTransition></AnimatePresence>
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <FloatingWhatsApp />
    </div>
  );
}
