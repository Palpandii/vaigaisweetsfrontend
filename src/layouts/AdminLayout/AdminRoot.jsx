import { Suspense, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { AdminAuthProvider } from '@/context/AdminAuthContext';

export default function AdminRoot() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
  return <AdminAuthProvider><Suspense fallback={<p className="py-20 text-center text-sm">Loading…</p>}><Outlet /></Suspense></AdminAuthProvider>;
}
