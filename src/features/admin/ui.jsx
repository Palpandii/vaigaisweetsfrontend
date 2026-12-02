import { useEffect } from 'react';
import { X } from 'lucide-react';
import { formatCurrency } from '@/utils/format';

export const inputCls = 'w-full rounded-lg border border-gold/50 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold';
export const th = 'whitespace-nowrap px-3 py-2 text-left text-xs font-semibold uppercase tracking-wide text-brown/70';
export const td = 'px-3 py-2.5 align-middle text-sm';
export const btnSm = 'inline-flex items-center gap-1 rounded-lg border border-gold/60 px-2.5 py-1.5 text-xs font-medium text-maroon transition hover:bg-gold/20 disabled:opacity-50';
export const STATUSES = ['NEW', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];
export const statusLabel = (s) => ({ OUT_FOR_DELIVERY: 'Out for delivery' }[s] || s.charAt(0) + s.slice(1).toLowerCase());
const tone = { NEW: 'bg-blue-100 text-blue-800', CONFIRMED: 'bg-indigo-100 text-indigo-800', PREPARING: 'bg-amber-100 text-amber-800', OUT_FOR_DELIVERY: 'bg-purple-100 text-purple-800', DELIVERED: 'bg-green-100 text-green-800', CANCELLED: 'bg-red-100 text-red-800' };

export const StatusBadge = ({ status }) => <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone[status]}`}>{statusLabel(status)}</span>;
export const Money = ({ value }) => formatCurrency(value);

export function PageHeader({ title, children }) {
  return <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold text-maroon-dark">{title}</h1><div className="flex flex-wrap items-center gap-2">{children}</div></div>;
}

export function Notice({ notice, onClose }) {
  if (!notice) return null;
  const ok = notice.type === 'ok';
  return (
    <div role={ok ? 'status' : 'alert'} className={`mb-4 flex items-start justify-between gap-3 rounded-lg px-4 py-2.5 text-sm ${ok ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-700'}`}>
      <span>{notice.text}</span><button aria-label="Dismiss" onClick={onClose}><X size={16} /></button>
    </div>
  );
}

export function Modal({ title, onClose, wide = false, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-lift sm:rounded-2xl ${wide ? 'sm:max-w-2xl' : 'sm:max-w-md'}`}>
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold text-maroon-dark">{title}</h2><button aria-label="Close" onClick={onClose}><X size={20} /></button></div>
        {children}
      </div>
    </div>
  );
}

export function ConfirmModal({ title, text, confirmLabel = 'Delete', busy, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose}>
      <p className="text-sm text-brown/80">{text}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button className={btnSm} onClick={onClose}>Cancel</button>
        <button disabled={busy} onClick={onConfirm} className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50">{busy ? 'Working…' : confirmLabel}</button>
      </div>
    </Modal>
  );
}

export const Loading = () => <p className="py-10 text-center text-sm text-brown/70">Loading…</p>;
export const TableWrap = ({ children }) => <div className="relative overflow-x-auto rounded-card bg-white shadow-card"><table className="min-w-full divide-y divide-gold/20">{children}</table></div>;
