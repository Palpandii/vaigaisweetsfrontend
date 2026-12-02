import { useState } from 'react';
import { Star, Trash2 } from 'lucide-react';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Notice, PageHeader, btnSm, inputCls } from '@/features/admin/ui';
import { errorMessage } from '@/services/api';
import { createReview, deleteReview, listReviews, setReviewApproval } from '@/services/adminService';

export default function AdminReviews() {
  const { data, loading, error, reload } = useFetch(listReviews);
  const [f, setF] = useState({ name: '', rating: '5', text: '' });
  const [formErr, setFormErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState(null);
  const act = async (fn, okText) => { setBusy(true); try { await fn(); if (okText) setNotice({ type: 'ok', text: okText }); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusy(false); } };
  const add = async (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2 || f.text.trim().length < 5) return setFormErr('Enter the customer name and their review.');
    setFormErr('');
    await act(async () => { await createReview({ name: f.name.trim(), rating: Number(f.rating), text: f.text.trim(), approved: true }); setF({ name: '', rating: '5', text: '' }); }, 'Review added');
  };
  return (
    <>
      <PageHeader title="Customer reviews" />
      <p className="mb-4 text-sm text-brown/70">Only add real reviews from your customers. Approved reviews appear on the home page.</p>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      <form noValidate onSubmit={add} className="mb-6 grid gap-3 rounded-card bg-white p-4 shadow-card sm:grid-cols-[1fr_7rem] ">
        <input aria-label="Customer name" className={inputCls} placeholder="Customer name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} maxLength={100} />
        <select aria-label="Rating" className={inputCls} value={f.rating} onChange={(e) => setF({ ...f, rating: e.target.value })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select>
        <textarea aria-label="Review text" className={`${inputCls} sm:col-span-2`} rows={2} placeholder="What the customer said" value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} maxLength={500} />
        {formErr && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{formErr}</p>}
        <div className="sm:col-span-2"><button disabled={busy} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">Add review</button></div>
      </form>
      {error && !data && <Notice notice={{ type: 'err', text: error }} />}
      {loading && !data ? <Loading /> : !data?.length ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No reviews yet.</p> : (
        <ul className="space-y-3">{data.map((r) => (
          <li key={r.id} className="flex flex-wrap items-start justify-between gap-3 rounded-card bg-white p-4 shadow-card">
            <div className="min-w-0 flex-1"><p className="font-semibold">{r.name} <span className="ml-2 inline-flex text-gold">{[...Array(r.rating)].map((_, i) => <Star key={i} size={14} className="fill-gold" />)}</span></p><p className="mt-1 text-sm text-brown/80">{r.text}</p></div>
            <div className="flex items-center gap-2"><button disabled={busy} className={btnSm} onClick={() => act(() => setReviewApproval(r.id, !r.approved), r.approved ? 'Review hidden' : 'Review published')}>{r.approved ? 'Hide' : 'Publish'}</button><button className={btnSm} onClick={() => setDeleting(r)} aria-label={`Delete review by ${r.name}`}><Trash2 size={13} /></button></div>
          </li>))}</ul>
      )}
      {deleting && <ConfirmModal title="Delete review?" text={`Remove ${deleting.name}'s review permanently?`} busy={busy} onConfirm={async () => { await act(() => deleteReview(deleting.id), 'Review deleted'); setDeleting(null); }} onClose={() => setDeleting(null)} />}
    </>
  );
}
