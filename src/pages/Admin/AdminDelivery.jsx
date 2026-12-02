import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Modal, Money, Notice, PageHeader, TableWrap, btnSm, inputCls, td, th } from '@/features/admin/ui';
import { errorMessage } from '@/services/api';
import { deleteDeliveryRule, listDeliveryRules, saveDeliveryRule } from '@/services/adminService';

const area = (r) => (r.pincodePrefix ? `Pincodes starting ${r.pincodePrefix}` : 'All other pincodes');

function RuleForm({ rule, onSaved, onClose }) {
    const [f, setF] = useState({ prefix: rule?.pincodePrefix || '', charge: rule ? String(rule.charge) : '', freeAbove: rule?.freeAbove ? String(rule.freeAbove) : '', active: rule?.active ?? true });
    const [err, setErr] = useState('');
    const [busy, setBusy] = useState(false);
    const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        if (!/^\d{0,6}$/.test(f.prefix)) return setErr('Pincode prefix must be digits only, up to 6.');
        if (f.charge === '' || !(Number(f.charge) >= 0)) return setErr('Enter the delivery charge (0 for free delivery).');
        setBusy(true);
        setErr('');
        try {
            await saveDeliveryRule(rule?.id, { pincodePrefix: f.prefix, charge: Number(f.charge), freeAbove: f.freeAbove ? Number(f.freeAbove) : null, active: f.active });
            onSaved(rule ? 'Delivery rule updated' : 'Delivery rule added');
        } catch (x) { setErr(errorMessage(x)); } finally { setBusy(false); }
    };

    return (
        <form noValidate onSubmit={submit} className="space-y-3">
            <label className="block text-sm font-medium">Pincode starts with<input className={`${inputCls} mt-1`} inputMode="numeric" maxLength={6} value={f.prefix} onChange={(e) => setF({ ...f, prefix: e.target.value.replace(/\D/g, '') })} placeholder="Leave empty for all other areas" /></label>
            <p className="-mt-2 text-xs text-brown/70">Example: 622 covers every pincode from 622000 to 622999. A longer prefix wins over a shorter one.</p>
            <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm font-medium">Delivery charge (₹)<input className={`${inputCls} mt-1`} type="number" min="0" value={f.charge} onChange={set('charge')} /></label>
                <label className="block text-sm font-medium">Free above (₹)<input className={`${inputCls} mt-1`} type="number" min="0" value={f.freeAbove} onChange={set('freeAbove')} placeholder="Never free" /></label>
            </div>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={f.active} onChange={set('active')} />Active</label>
            {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
            <div className="flex justify-end gap-2"><button type="button" className={btnSm} onClick={onClose}>Cancel</button><button type="submit" disabled={busy} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">{busy ? 'Saving…' : 'Save rule'}</button></div>
        </form>
    );
}

export default function AdminDelivery() {
    const { data, loading, error, reload } = useFetch(listDeliveryRules);
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState(null);

    const remove = async () => {
        setBusy(true);
        try { await deleteDeliveryRule(deleting.id); setNotice({ type: 'ok', text: 'Delivery rule deleted' }); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusy(false); setDeleting(null); }
    };

    return (
        <>
            <PageHeader title="Delivery charges"><button onClick={() => setEditing({})} className="inline-flex items-center gap-1 rounded-lg bg-maroon px-3 py-2 text-sm font-semibold text-white hover:bg-maroon-light"><Plus size={16} />Add rule</button></PageHeader>
            <p className="mb-4 text-sm text-brown/70">Set the delivery charge by pincode. Customers see it at checkout and it is added to their order total. With no rules, delivery is confirmed with the customer on WhatsApp and nothing is added.</p>
            <Notice notice={notice} onClose={() => setNotice(null)} />
            {error && !data && <Notice notice={{ type: 'err', text: error }} />}
            {loading && !data ? <Loading /> : !data?.length ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No delivery rules yet.</p> : (
                <TableWrap>
                    <thead><tr><th className={th}>Area</th><th className={th}>Charge</th><th className={th}>Free above</th><th className={th}>Status</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
                    <tbody className="divide-y divide-gold/10">{data.map((r) => (
                        <tr key={r.id}>
                            <td className={td}>{area(r)}</td><td className={td}>{Number(r.charge) === 0 ? 'Free' : <Money value={r.charge} />}</td>
                            <td className={td}>{r.freeAbove ? <Money value={r.freeAbove} /> : '—'}</td>
                            <td className={td}><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.active ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'}`}>{r.active ? 'Active' : 'Off'}</span></td>
                            <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setEditing(r)} aria-label={`Edit ${area(r)}`}><Pencil size={13} />Edit</button>{' '}<button className={btnSm} onClick={() => setDeleting(r)} aria-label={`Delete ${area(r)}`}><Trash2 size={13} />Delete</button></td>
                        </tr>))}</tbody>
                </TableWrap>
            )}
            {editing && <Modal wide title={editing.id ? 'Edit delivery rule' : 'Add delivery rule'} onClose={() => setEditing(null)}><RuleForm rule={editing.id ? editing : null} onClose={() => setEditing(null)} onSaved={(t) => { setEditing(null); setNotice({ type: 'ok', text: t }); reload(); }} /></Modal>}
            {deleting && <ConfirmModal title="Delete delivery rule?" text={`${area(deleting)} will no longer have this charge. Past orders keep what they were charged.`} busy={busy} onConfirm={remove} onClose={() => setDeleting(null)} />}
        </>
    );
}