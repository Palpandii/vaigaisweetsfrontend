import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import ImageField from '@/features/admin/ImageField';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Modal, Notice, PageHeader, TableWrap, btnSm, inputCls, td, th } from '@/features/admin/ui';
import { assetUrl, errorMessage } from '@/services/api';
import { deleteBanner, listBanners, saveBanner } from '@/services/adminService';

const PLACEMENTS = { HERO: 'Home slider', PROMO: 'Promo strip' };

function BannerForm({ banner, onSaved, onClose }) {
  const [f, setF] = useState({
    placement: banner?.placement || 'HERO', title: banner?.title || '', accent: banner?.accent || '', text: banner?.text || '',
    emoji: banner?.emoji || '', imageUrl: banner?.image || '', sortOrder: String(banner?.sortOrder ?? 0), active: banner?.active ?? true,
  });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (f.title.trim().length < 2) return setErr('Enter a heading.');
    if (f.imageUrl && !/^(\/|https?:\/\/)/.test(f.imageUrl)) return setErr('Image must start with / or http(s)://');
    setBusy(true);
    setErr('');
    try {
      await saveBanner(banner?.id, { ...f, title: f.title.trim(), sortOrder: Number(f.sortOrder) || 0 });
      onSaved(banner ? 'Banner updated' : 'Banner added');
    } catch (x) { setErr(errorMessage(x)); } finally { setBusy(false); }
  };

  return (
    <form noValidate onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium">Where to show<select className={`${inputCls} mt-1`} value={f.placement} onChange={set('placement')}>{Object.entries(PLACEMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        <label className="block text-sm font-medium">Order<input className={`${inputCls} mt-1`} type="number" value={f.sortOrder} onChange={set('sortOrder')} /></label>
      </div>
      <label className="block text-sm font-medium">Heading<input className={`${inputCls} mt-1`} value={f.title} onChange={set('title')} maxLength={120} /></label>
      {f.placement === 'HERO' && <label className="block text-sm font-medium">Highlighted line (optional)<input className={`${inputCls} mt-1`} value={f.accent} onChange={set('accent')} maxLength={120} /></label>}
      <label className="block text-sm font-medium">Text (optional)<textarea className={`${inputCls} mt-1`} rows={2} value={f.text} onChange={set('text')} maxLength={300} /></label>
      <label className="block text-sm font-medium">Emoji (shown without a photo)<input className={`${inputCls} mt-1`} value={f.emoji} onChange={set('emoji')} maxLength={8} /></label>
      <ImageField label="Banner photo" value={f.imageUrl} onChange={(v) => setF((x) => ({ ...x, imageUrl: v }))} emoji={f.emoji || '🍬'} previewClass="h-20 w-32"
        hint={f.placement === 'HERO' ? 'Wide photo, about 1600 × 900 px.' : 'Wide photo, about 1200 × 600 px.'} onBusyChange={setUploading} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.active} onChange={set('active')} />Show on the website</label>
      {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
      <div className="flex justify-end gap-2"><button type="button" className={btnSm} onClick={onClose}>Cancel</button><button type="submit" disabled={busy || uploading} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">{busy ? 'Saving…' : 'Save banner'}</button></div>
    </form>
  );
}

export default function AdminBanners() {
  const { data, loading, error, reload } = useFetch(listBanners);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const remove = async () => {
    setBusy(true);
    try { await deleteBanner(deleting.id); setNotice({ type: 'ok', text: 'Banner deleted' }); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusy(false); setDeleting(null); }
  };

  return (
    <>
      <PageHeader title="Banners"><button onClick={() => setEditing({})} className="inline-flex items-center gap-1 rounded-lg bg-maroon px-3 py-2 text-sm font-semibold text-white hover:bg-maroon-light"><Plus size={16} />Add banner</button></PageHeader>
      <p className="mb-4 text-sm text-brown/70">The home slider rotates through every visible “Home slider” banner. The “Promo strip” banner is the picture shown lower on the home page. If no slider banner is visible, the default slides are shown.</p>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {error && !data && <Notice notice={{ type: 'err', text: error }} />}
      {loading && !data ? <Loading /> : !data?.length ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No banners yet.</p> : (
        <TableWrap>
          <thead><tr><th className={th}>Banner</th><th className={th}>Where</th><th className={th}>Order</th><th className={th}>Status</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
          <tbody className="divide-y divide-gold/10">{data.map((b) => (
            <tr key={b.id}>
              <td className={td}><div className="flex items-center gap-3"><SmartImage src={assetUrl(b.image)} alt={b.title} emoji={b.emoji || '🍬'} className="h-12 w-20 shrink-0 rounded-lg !text-xl" /><div><p className="font-medium">{b.title}</p>{b.accent && <p className="text-xs text-brown/60">{b.accent}</p>}</div></div></td>
              <td className={td}>{PLACEMENTS[b.placement]}</td><td className={td}>{b.sortOrder}</td>
              <td className={td}><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${b.active ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>{b.active ? 'Visible' : 'Hidden'}</span></td>
              <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setEditing(b)} aria-label={`Edit ${b.title}`}><Pencil size={13} />Edit</button>{' '}<button className={btnSm} onClick={() => setDeleting(b)} aria-label={`Delete ${b.title}`}><Trash2 size={13} />Delete</button></td>
            </tr>))}</tbody>
        </TableWrap>
      )}
      {editing && <Modal wide title={editing.id ? 'Edit banner' : 'Add banner'} onClose={() => setEditing(null)}><BannerForm banner={editing.id ? editing : null} onClose={() => setEditing(null)} onSaved={(t) => { setEditing(null); setNotice({ type: 'ok', text: t }); reload(); }} /></Modal>}
      {deleting && <ConfirmModal title="Delete banner?" text={`“${deleting.title}” and its uploaded photo will be removed permanently.`} busy={busy} onConfirm={remove} onClose={() => setDeleting(null)} />}
    </>
  );
}
