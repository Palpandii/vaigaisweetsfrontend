import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { USE_API, errorMessage } from '@/services/api';
import { inputCls } from '@/features/admin/ui';

export default function AdminLogin() {
  const { user, login } = useAdminAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const [f, setF] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to={loc.state?.from || '/admin'} replace />;

  const submit = async (e) => {
    e.preventDefault();
    if (!f.email.trim() || !f.password) return setError('Enter your email and password.');
    setBusy(true);
    setError('');
    try { await login(f.email.trim(), f.password); navigate(loc.state?.from || '/admin', { replace: true }); } catch (err) { setError(errorMessage(err)); } finally { setBusy(false); }
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-maroon-dark p-4">
      <form noValidate onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow-lift">
        <div className="text-center"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-maroon text-gold-light"><Lock size={20} /></span><h1 className="mt-3 text-2xl font-bold text-maroon-dark">Admin login</h1><p className="text-sm text-brown/70">Vaigai Snacks</p></div>
        {!USE_API && <p role="alert" className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">Backend not connected. Set VITE_API_URL in .env and restart.</p>}
        <label className="block text-sm font-medium">Email<input className={`${inputCls} mt-1`} type="email" autoComplete="username" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
        <label className="block text-sm font-medium">Password<input className={`${inputCls} mt-1`} type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
        {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <Button type="submit" variant="maroon" className="w-full" disabled={busy || !USE_API}>{busy ? 'Signing in…' : 'Sign in'}</Button>
      </form>
    </div>
  );
}
