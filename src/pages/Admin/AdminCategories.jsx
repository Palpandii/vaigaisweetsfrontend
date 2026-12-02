import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import ImageField from '@/features/admin/ImageField';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Modal, Notice, PageHeader, TableWrap, btnSm, inputCls, td, th } from '@/features/admin/ui';
import { assetUrl, errorMessage } from '@/services/api';
import { deleteCategory, listCategories, saveCategory } from '@/services/adminService';

function CategoryForm({ category, onSaved, onClose }) {
  const [f, setF] = useState({ name: category?.name || '', emoji: category?.emoji || '', imageUrl: category?.image || '', sortOrder: String(category?.sortOrder ?? 0) });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr('Enter the category name.');
    if (f.imageUrl && !/^(\/|https?:\/\/)/.test(f.imageUrl)) return setErr('Image must start with / or http(s)://');
    setBusy(true);
    setErr('');
    try { await saveCategory(category?.id, { name: f.name.trim(), emoji: f.emoji, imageUrl: f.imageUrl, sortOrder: Number(f.sortOrder) || 0 }); onSaved(category ? 'Category updated' : 'Category added'); } catch (x) { setErr(errorMessage(x)); } finally { setBusy(false); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form noValidate onSubmit={submit} className="space-y-3">
      <label className="block text-sm font-medium">Name<input className={`${inputCls} mt-1`} value={f.name} onChange={set('name')} maxLength={100} /></label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-medium">Emoji<input className={`${inputCls} mt-1`} value={f.emoji} onChange={set('emoji')} maxLength={8} /></label>
        <label className="block text-sm font-medium">Sort order<input className={`${inputCls} mt-1`} type="number" value={f.sortOrder} onChange={set('sortOrder')} /></label>
      </div>
      <ImageField label="Category photo (optional)" value={f.imageUrl} onChange={(v) => setF((x) => ({ ...x, imageUrl: v }))} emoji={f.emoji || '🍬'} onBusyChange={setUploading} />
      {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
      <div className="flex justify-end gap-2"><button type="button" className={btnSm} onClick={onClose}>Cancel</button><button type="submit" disabled={busy || uploading} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">{busy ? 'Saving…' : 'Save'}</button></div>
    </form>
  );
}

export default function AdminCategories() {
  const { data, loading, error, reload } = useFetch(listCategories);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const remove = async () => {
    setBusy(true);
    try { await deleteCategory(deleting.id); setNotice({ type: 'ok', text: `${deleting.name} deleted` }); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusy(false); setDeleting(null); }
  };
  return (
    <>
      <PageHeader title="Categories"><button onClick={() => setEditing({})} className="inline-flex items-center gap-1 rounded-lg bg-maroon px-3 py-2 text-sm font-semibold text-white hover:bg-maroon-light"><Plus size={16} />Add category</button></PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {error && !data && <Notice notice={{ type: 'err', text: error }} />}
      {loading && !data ? <Loading /> : !data?.length ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No categories yet.</p> : (
        <TableWrap>
          <thead><tr><th className={th}>Category</th><th className={th}>Slug</th><th className={th}>Order</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
          <tbody className="divide-y divide-gold/10">{data.map((c) => (
            <tr key={c.id}><td className={td}><div className="flex items-center gap-3"><SmartImage src={assetUrl(c.image)} alt={c.name} emoji={c.emoji || '🍬'} className="h-10 w-10 shrink-0 rounded-lg !text-xl" />{c.name}</div></td><td className={td}>{c.slug}</td><td className={td}>{c.sortOrder}</td>
              <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setEditing(c)} aria-label={`Edit ${c.name}`}><Pencil size={13} />Edit</button>{' '}<button className={btnSm} onClick={() => setDeleting(c)} aria-label={`Delete ${c.name}`}><Trash2 size={13} />Delete</button></td></tr>))}</tbody>
        </TableWrap>
      )}
      {editing && <Modal title={editing.id ? 'Edit category' : 'Add category'} onClose={() => setEditing(null)}><CategoryForm category={editing.id ? editing : null} onClose={() => setEditing(null)} onSaved={(t) => { setEditing(null); setNotice({ type: 'ok', text: t }); reload(); }} /></Modal>}
      {deleting && <ConfirmModal title="Delete category?" text={`“${deleting.name}” can only be deleted when it has no products.`} busy={busy} onConfirm={remove} onClose={() => setDeleting(null)} />}
    </>
  );
}
