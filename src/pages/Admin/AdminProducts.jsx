import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import ProductForm from '@/features/admin/ProductForm';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Modal, Money, Notice, PageHeader, TableWrap, btnSm, inputCls, td, th } from '@/features/admin/ui';
import { assetUrl, errorMessage } from '@/services/api';
import { deleteProduct, listCategories, listProducts } from '@/services/adminService';

export default function AdminProducts() {
  const products = useFetch(listProducts);
  const cats = useFetch(listCategories);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [q, setQ] = useState('');
  const list = (products.data || []).filter((p) => p.name.toLowerCase().includes(q.trim().toLowerCase()));

  const remove = async () => {
    setBusy(true);
    try { await deleteProduct(deleting.id); setNotice({ type: 'ok', text: `${deleting.name} deleted` }); setDeleting(null); products.reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); setDeleting(null); } finally { setBusy(false); }
  };
  return (
    <>
      <PageHeader title="Products">
        <input aria-label="Search products" className={`${inputCls} w-44`} placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button disabled={!cats.data?.length} onClick={() => setEditing({})} className="inline-flex items-center gap-1 rounded-lg bg-maroon px-3 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50"><Plus size={16} />Add product</button>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {products.error && !products.data && <Notice notice={{ type: 'err', text: products.error }} />}
      {products.loading && !products.data ? <Loading /> : list.length === 0 ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">{q ? 'No products match your search.' : 'No products yet. Add your first one.'}</p> : (
        <TableWrap>
          <thead><tr><th className={th}>Product</th><th className={th}>Category</th><th className={th}>Price</th><th className={th}>Stock</th><th className={th}>Status</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
          <tbody className="divide-y divide-gold/10">{list.map((p) => (
            <tr key={p.id}>
              <td className={td}><div className="flex items-center gap-3"><SmartImage src={assetUrl(p.image)} alt={p.name} emoji={p.emoji || '🍬'} className="h-10 w-10 shrink-0 rounded-lg !text-xl" /><div><p className="font-medium">{p.name}</p><p className="text-xs text-brown/60">{p.weight}</p></div></div></td>
              <td className={td}>{p.categoryName}</td><td className={td}><Money value={p.price} /></td>
              <td className={td}>{p.stock == null ? '—' : <span className={p.stock <= 10 ? 'font-semibold text-red-600' : ''}>{p.stock === 0 ? 'Out' : `${p.stock} kg`}</span>}</td>
              <td className={td}><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.active ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>{p.active ? 'Visible' : 'Hidden'}</span></td>
              <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`}><Pencil size={13} />Edit</button>{' '}<button className={btnSm} onClick={() => setDeleting(p)} aria-label={`Delete ${p.name}`}><Trash2 size={13} />Delete</button></td>
            </tr>))}</tbody>
        </TableWrap>
      )}
      {editing && cats.data && (
        <Modal title={editing.id ? 'Edit product' : 'Add product'} wide onClose={() => setEditing(null)}>
          <ProductForm product={editing.id ? editing : null} categories={cats.data} onClose={() => setEditing(null)} onSaved={(text) => { setEditing(null); setNotice({ type: 'ok', text }); products.reload(); }} />
        </Modal>
      )}
      {deleting && <ConfirmModal title="Delete product?" text={`“${deleting.name}” will be removed from the website. Past orders keep their details.`} busy={busy} onConfirm={remove} onClose={() => setDeleting(null)} />}
    </>
  );
}