import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Money, Notice, PageHeader, TableWrap, btnSm, inputCls, td, th } from '@/features/admin/ui';
import { errorMessage } from '@/services/api';
import { deleteCustomer, downloadCsv, getCustomers } from '@/services/adminService';
import { formatDateTime } from '@/utils/format';

export default function AdminCustomers() {
  const { data, loading, error, reload } = useFetch(getCustomers);
  const [q, setQ] = useState('');
  const [exportError, setExportError] = useState('');
  const [notice, setNotice] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [busy, setBusy] = useState(false);
  const term = q.trim().toLowerCase();
  const list = (data || []).filter((c) => !term || c.name.toLowerCase().includes(term) || c.phone.includes(term));

  const remove = async () => {
    setBusy(true);
    try {
      await deleteCustomer(deleting.phone);
      setNotice({ type: 'ok', text: `${deleting.name} and all their orders were deleted` });
      reload();
    } catch (e) {
      setNotice({ type: 'err', text: errorMessage(e) });
    } finally {
      setBusy(false);
      setDeleting(null);
    }
  };

  return (
    <>
      <PageHeader title="Customers"><input aria-label="Search customers" className={`${inputCls} w-52`} placeholder="Name or phone" value={q} onChange={(e) => setQ(e.target.value)} /><button className={btnSm} onClick={() => downloadCsv('customers').catch((e) => setExportError(e.message))}>Export to Excel (CSV)</button></PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {exportError && <Notice notice={{ type: 'err', text: 'Could not export. Please try again.' }} onClose={() => setExportError('')} />}
      {error && !data && <Notice notice={{ type: 'err', text: error }} />}
      {loading && !data ? <Loading /> : list.length === 0 ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No customers yet. They appear after the first order.</p> : (
        <TableWrap>
          <thead><tr><th className={th}>Customer</th><th className={th}>Phone</th><th className={th}>Orders</th><th className={th}>Total spent</th><th className={th}>Last order</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
          <tbody className="divide-y divide-gold/10">{list.map((c) => (
            <tr key={c.phone}>
              <td className={td}>{c.name}</td>
              <td className={td}><a className="text-maroon underline" href={`tel:${c.phone}`}>{c.phone}</a></td>
              <td className={td}>{c.orders}</td>
              <td className={td}><Money value={c.totalSpent} /></td>
              <td className={td}>{formatDateTime(c.lastOrderAt)}</td>
              <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setDeleting(c)} aria-label={`Delete customer ${c.name}`}><Trash2 size={13} />Delete</button></td>
            </tr>))}</tbody>
        </TableWrap>
      )}
      {deleting && <ConfirmModal title="Delete customer?" text={`${deleting.name} and all their ${deleting.orders} order(s) will be removed. This cannot be undone.`} busy={busy} onConfirm={remove} onClose={() => setDeleting(null)} />}
    </>
  );
}