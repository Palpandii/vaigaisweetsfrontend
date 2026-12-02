import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Modal, Money, Notice, PageHeader, TableWrap, btnSm, inputCls, td, th } from '@/features/admin/ui';
import { errorMessage } from '@/services/api';
import { deleteCoupon, listCoupons, saveCoupon } from '@/services/adminService';

const today = () => new Date().toISOString().slice(0, 10);
const describe = (c) => (c.type === 'PERCENT' ? `${Number(c.value)}% off${c.maxDiscount ? ` (max ₹${Number(c.maxDiscount)})` : ''}` : `₹${Number(c.value)} off`);

function CouponForm({ coupon, onSaved, onClose }) {
    const [f, setF] = useState({
        code: coupon?.code || '', type: coupon?.type || 'PERCENT', value: coupon ? String(coupon.value) : '', minOrder: coupon?.minOrder ? String(coupon.minOrder) : '',
        maxDiscount: coupon?.maxDiscount ? String(coupon.maxDiscount) : '', expiresOn: coupon?.expiresOn || '', usageLimit: coupon?.usageLimit ? String(coupon.usageLimit) : '', active: coupon?.active ?? true,
    });
    const [err, setErr] = useState('');
    const [busy, setBusy] = useState(false);
    const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        const value = Number(f.value);
        if (!/^[A-Za-z0-9]{3,20}$/.test(f.code.trim())) return setErr('Code must be 3-20 letters or numbers, with no spaces.');
        if (!(value > 0)) return setErr('Enter a discount above 0.');
        if (f.type === 'PERCENT' && value > 100) return setErr('A percentage discount cannot be more than 100.');
        setBusy(true);
        setErr('');
        try {
            await saveCoupon(coupon?.id, {
                code: f.code.trim().toUpperCase(), type: f.type, value, minOrder: f.minOrder ? Number(f.minOrder) : null,
                maxDiscount: f.type === 'PERCENT' && f.maxDiscount ? Number(f.maxDiscount) : null, expiresOn: f.expiresOn || null,
                usageLimit: f.usageLimit ? Math.floor(Number(f.usageLimit)) : null, active: f.active,
            });
            onSaved(coupon ? 'Coupon updated' : 'Coupon added');
        } catch (x) { setErr(errorMessage(x)); } finally { setBusy(false); }
    };

    return (
        <form noValidate onSubmit={submit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm font-medium">Code<input className={`${inputCls} mt-1 uppercase`} value={f.code} onChange={set('code')} maxLength={20} placeholder="FIRST10" /></label>
                <label className="block text-sm font-medium">Type<select className={`${inputCls} mt-1`} value={f.type} onChange={set('type')}><option value="PERCENT">Percentage (%)</option><option value="FLAT">Flat amount (₹)</option></select></label>
                <label className="block text-sm font-medium">{f.type === 'PERCENT' ? 'Percent off' : 'Amount off (₹)'}<input className={`${inputCls} mt-1`} type="number" min="0" step="0.01" value={f.value} onChange={set('value')} /></label>
                <label className="block text-sm font-medium">Minimum order (₹)<input className={`${inputCls} mt-1`} type="number" min="0" value={f.minOrder} onChange={set('minOrder')} placeholder="None" /></label>
                {f.type === 'PERCENT' && <label className="block text-sm font-medium">Maximum discount (₹)<input className={`${inputCls} mt-1`} type="number" min="0" value={f.maxDiscount} onChange={set('maxDiscount')} placeholder="No limit" /></label>}
                <label className="block text-sm font-medium">Expires on<input className={`${inputCls} mt-1`} type="date" value={f.expiresOn} onChange={set('expiresOn')} /></label>
                <label className="block text-sm font-medium">Total uses allowed<input className={`${inputCls} mt-1`} type="number" min="1" value={f.usageLimit} onChange={set('usageLimit')} placeholder="Unlimited" /></label>
            </div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.active} onChange={set('active')} />Active</label>
            {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
            <div className="flex justify-end gap-2"><button type="button" className={btnSm} onClick={onClose}>Cancel</button><button type="submit" disabled={busy} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">{busy ? 'Saving…' : 'Save coupon'}</button></div>
        </form>
    );
}

export default function AdminCoupons() {
    const { data, loading, error, reload } = useFetch(listCoupons);
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState(null);

    const remove = async () => {
        setBusy(true);
        try { await deleteCoupon(deleting.id); setNotice({ type: 'ok', text: 'Coupon deleted' }); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusy(false); setDeleting(null); }
    };

    return (
        <>
            <PageHeader title="Coupons"><button onClick={() => setEditing({})} className="inline-flex items-center gap-1 rounded-lg bg-maroon px-3 py-2 text-sm font-semibold text-white hover:bg-maroon-light"><Plus size={16} />Add coupon</button></PageHeader>
            <Notice notice={notice} onClose={() => setNotice(null)} />
            {error && !data && <Notice notice={{ type: 'err', text: error }} />}
            {loading && !data ? <Loading /> : !data?.length ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No coupons yet.</p> : (
                <TableWrap>
                    <thead><tr><th className={th}>Code</th><th className={th}>Discount</th><th className={th}>Min order</th><th className={th}>Used</th><th className={th}>Expires</th><th className={th}>Status</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody className="divide-y divide-gold/10">{data.map((c) => {
                        const expired = c.expiresOn && c.expiresOn < today();
                        return (
                            <tr key={c.id}>
                                <td className={`${td} font-mono font-semibold`}>{c.code}</td><td className={td}>{describe(c)}</td>
                                <td className={td}>{c.minOrder ? <Money value={c.minOrder} /> : '—'}</td><td className={td}>{c.usedCount}{c.usageLimit ? ` / ${c.usageLimit}` : ''}</td>
                                <td className={td}>{c.expiresOn || '—'}</td>
                                <td className={td}><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c.active && !expired ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>{expired ? 'Expired' : c.active ? 'Active' : 'Off'}</span></td>
                                <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setEditing(c)} aria-label={`Edit ${c.code}`}><Pencil size={13} />Edit</button>{' '}<button className={btnSm} onClick={() => setDeleting(c)} aria-label={`Delete ${c.code}`}><Trash2 size={13} />Delete</button></td>
                            </tr>
                        );
                    })}</tbody>
                </TableWrap>
            )}
            {editing && <Modal wide title={editing.id ? 'Edit coupon' : 'Add coupon'} onClose={() => setEditing(null)}><CouponForm coupon={editing.id ? editing : null} onClose={() => setEditing(null)} onSaved={(t) => { setEditing(null); setNotice({ type: 'ok', text: t }); reload(); }} /></Modal>}
            {deleting && <ConfirmModal title="Delete coupon?" text={`“${deleting.code}” will stop working. Past orders keep their discount.`} busy={busy} onConfirm={remove} onClose={() => setDeleting(null)} />}
        </>
    );
}