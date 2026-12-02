import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageCircle, Trash2 } from 'lucide-react';
import { useFetch } from '@/features/admin/useFetch';
import { ConfirmModal, Loading, Modal, Money, Notice, PageHeader, STATUSES, StatusBadge, TableWrap, btnSm, inputCls, statusLabel, td, th } from '@/features/admin/ui';
import { errorMessage } from '@/services/api';
import { deleteOrder, downloadCsv, listOrders, setOrderStatus, setPaymentStatus } from '@/services/adminService';
import { formatDateTime } from '@/utils/format';

const PAY_TONE = { PAID: 'bg-green-100 text-green-800', SUBMITTED: 'bg-amber-100 text-amber-800', FAILED: 'bg-red-100 text-red-800', PENDING: 'bg-gray-200 text-gray-700' };
const payLabel = (o) => (o.paymentMethod === 'UPI'
  ? { PENDING: 'UPI: unpaid', SUBMITTED: 'UPI: verify', PAID: 'UPI: paid', FAILED: 'UPI: not received' }[o.paymentStatus]
  : o.paymentStatus === 'PAID' ? 'COD: paid' : 'COD');
const PayBadge = ({ order }) => <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${PAY_TONE[order.paymentStatus] || PAY_TONE.PENDING}`}>{payLabel(order)}</span>;

const StatusSelect = ({ order, busy, onChange }) => (
  <select aria-label={`Status for ${order.orderNumber}`} disabled={busy} value={order.status} onChange={(e) => onChange(order, e.target.value)} className="rounded-lg border border-gold/50 bg-white px-2 py-1 text-xs">
    {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
  </select>
);

export default function AdminOrders() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState('');
  const [payment, setPayment] = useState(params.get('payment') === 'SUBMITTED' ? 'SUBMITTED' : '');
  const [text, setText] = useState('');
  const [q, setQ] = useState('');
  const [page, setPage] = useState(0);
  const { data, loading, error, reload } = useFetch(() => listOrders({ status: status || undefined, payment: payment || undefined, q, page, size: 15 }), [status, payment, q, page]);
  const [selected, setSelected] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [notice, setNotice] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [deleteBusy, setDeleteBusy] = useState(false);

  const change = async (order, next) => {
    setBusyId(order.id);
    try { const updated = await setOrderStatus(order.id, next); setNotice({ type: 'ok', text: `${order.orderNumber} is now ${statusLabel(next)}` }); setSelected((s) => (s?.id === order.id ? updated : s)); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusyId(null); }
  };
  const changePayment = async (order, next) => {
    setBusyId(order.id);
    try { const updated = await setPaymentStatus(order.id, next); setNotice({ type: 'ok', text: `${order.orderNumber} payment marked ${next.toLowerCase()}` }); setSelected((s) => (s?.id === order.id ? updated : s)); reload(); } catch (e) { setNotice({ type: 'err', text: errorMessage(e) }); } finally { setBusyId(null); }
  };
  const removeOrder = async () => {
    setDeleteBusy(true);
    try {
      await deleteOrder(deleting.id);
      setNotice({ type: 'ok', text: `${deleting.orderNumber} deleted` });
      setSelected((s) => (s?.id === deleting.id ? null : s));
      reload();
    } catch (e) {
      setNotice({ type: 'err', text: errorMessage(e) });
    } finally {
      setDeleteBusy(false);
      setDeleting(null);
    }
  };
  const orders = data?.content || [];
  return (
    <>
      <PageHeader title="Orders">
        <select aria-label="Filter by status" className={`${inputCls} w-44`} value={status} onChange={(e) => { setStatus(e.target.value); setPage(0); }}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}</select>
        <select aria-label="Filter by payment" className={`${inputCls} w-44`} value={payment} onChange={(e) => { setPayment(e.target.value); setPage(0); }}><option value="">All payments</option><option value="SUBMITTED">UPI to verify</option></select>
        <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setQ(text.trim()); setPage(0); }}><input aria-label="Search orders" className={`${inputCls} w-48`} placeholder="Order no, name, phone" value={text} onChange={(e) => setText(e.target.value)} /><button className={btnSm}>Search</button></form>
        <button className={btnSm} onClick={() => downloadCsv('orders').catch((e) => setNotice({ type: 'err', text: errorMessage(e) }))}>Export to Excel (CSV)</button>
      </PageHeader>
      <Notice notice={notice} onClose={() => setNotice(null)} />
      {error && !data && <Notice notice={{ type: 'err', text: error }} />}
      {loading && !data ? <Loading /> : orders.length === 0 ? <p className="rounded-card bg-white p-8 text-center text-sm text-brown/70 shadow-card">No orders found.</p> : (
        <>
          <TableWrap>
            <thead><tr><th className={th}>Order</th><th className={th}>Customer</th><th className={th}>Items</th><th className={th}>Total</th><th className={th}>Payment</th><th className={th}>Status</th><th className={th}>Placed</th><th className={th}><span className="sr-only">Actions</span></th></tr></thead>
            <tbody className="divide-y divide-gold/10">{orders.map((o) => (
              <tr key={o.id}>
                <td className={td}><button className="font-medium text-maroon underline" onClick={() => setSelected(o)}>{o.orderNumber}</button></td>
                <td className={td}>{o.customerName}<p className="text-xs text-brown/60">{o.phone}</p></td><td className={td}>{o.items.length}</td><td className={td}><Money value={o.total} /></td>
                <td className={td}><PayBadge order={o} /></td>
                <td className={td}><StatusSelect order={o} busy={busyId === o.id} onChange={change} /></td><td className={td}>{formatDateTime(o.createdAt)}</td>
                <td className={`${td} whitespace-nowrap text-right`}><button className={btnSm} onClick={() => setDeleting(o)} aria-label={`Delete ${o.orderNumber}`}><Trash2 size={13} />Delete</button></td>
              </tr>))}</tbody>
          </TableWrap>
          <div className="mt-3 flex items-center justify-between text-sm"><span className="text-brown/70">Page {data.page + 1} of {Math.max(1, data.totalPages)} · {data.totalElements} orders</span>
            <div className="flex gap-2"><button className={btnSm} disabled={page === 0} onClick={() => setPage(page - 1)}><ChevronLeft size={14} />Prev</button><button className={btnSm} disabled={page + 1 >= data.totalPages} onClick={() => setPage(page + 1)}>Next<ChevronRight size={14} /></button></div></div>
        </>
      )}
      {selected && (
        <Modal title={`Order ${selected.orderNumber}`} wide onClose={() => setSelected(null)}>
          <div className="grid gap-4 text-sm sm:grid-cols-2">
            <div><p className="font-semibold">{selected.customerName}</p><a className="text-maroon underline" href={`tel:${selected.phone}`}>{selected.phone}</a>{selected.email && <p>{selected.email}</p>}<p className="mt-2 text-brown/80">{selected.address} – {selected.pincode}</p></div>
            <div className="space-y-2"><StatusBadge status={selected.status} /><div><StatusSelect order={selected} busy={busyId === selected.id} onChange={change} /></div><p className="text-xs text-brown/60">{formatDateTime(selected.createdAt)}</p></div>
          </div>
          <table className="mt-4 w-full text-sm"><thead><tr><th className={th}>Item</th><th className={th}>Price/kg</th><th className={th}>Qty</th><th className={`${th} text-right`}>Amount</th></tr></thead>
            <tbody className="divide-y divide-gold/10">{selected.items.map((i) => <tr key={i.productId}><td className={td}>{i.name}</td><td className={td}><Money value={i.unitPrice} /></td><td className={td}>{i.quantity} kg</td><td className={`${td} text-right`}><Money value={i.lineTotal} /></td></tr>)}</tbody>
            <tfoot>{Number(selected.deliveryCharge) > 0 && <tr><td colSpan={3} className={`${td} text-right`}>Delivery</td><td className={`${td} text-right`}><Money value={selected.deliveryCharge} /></td></tr>}{Number(selected.discount) > 0 && <tr><td colSpan={3} className={`${td} text-right`}>Discount{selected.couponCode ? ` (${selected.couponCode})` : ''}</td><td className={`${td} text-right text-green-700`}>-<Money value={selected.discount} /></td></tr>}<tr><td colSpan={3} className={`${td} text-right font-semibold`}>Total</td><td className={`${td} text-right font-bold`}><Money value={selected.total} /></td></tr></tfoot></table>
          <div className="mt-4 rounded-lg bg-ivory p-3 text-sm">
            <p className="flex flex-wrap items-center gap-2 font-semibold">Payment <PayBadge order={selected} /></p>
            {selected.paymentMethod === 'UPI' && selected.upiReference && <p className="mt-2">UPI reference: <span className="font-mono font-semibold">{selected.upiReference}</span><span className="block text-xs text-brown/70">Check this reference and the amount (<Money value={selected.total} />) in your UPI app or bank statement, then mark it paid.</span></p>}
            {selected.paymentMethod === 'UPI' && !selected.upiReference && <p className="mt-2 text-xs text-brown/70">The customer has not sent a UPI reference yet.</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button className={btnSm} disabled={busyId === selected.id || selected.paymentStatus === 'PAID'} onClick={() => changePayment(selected, 'PAID')}>Mark paid</button>
              {selected.paymentMethod === 'UPI' && <button className={btnSm} disabled={busyId === selected.id || selected.paymentStatus === 'FAILED'} onClick={() => changePayment(selected, 'FAILED')}>Not received</button>}
              <button className={btnSm} disabled={busyId === selected.id || selected.paymentStatus === 'PENDING'} onClick={() => changePayment(selected, 'PENDING')}>Reset to unpaid</button>
            </div>
          </div>
          <Link to={`/admin/invoice/${selected.id}`} className={`${btnSm} mr-2 mt-4`}>Invoice</Link>
          <a target="_blank" rel="noreferrer" className={`${btnSm} mt-4`} href={`https://wa.me/91${selected.phone}?text=${encodeURIComponent(`Hi ${selected.customerName}, your Vaigai Snacks order ${selected.orderNumber} is ${statusLabel(selected.status)}.`)}`}><MessageCircle size={14} />Message customer on WhatsApp</a>
        </Modal>
      )}
      {deleting && <ConfirmModal title="Delete order?" text={`Order ${deleting.orderNumber} for ${deleting.customerName} will be removed. This cannot be undone.`} busy={deleteBusy} onConfirm={removeOrder} onClose={() => setDeleting(null)} />}
    </>
  );
}