import { Link } from 'react-router-dom';
import { useFetch } from '@/features/admin/useFetch';
import { getDashboard } from '@/services/adminService';
import { Loading, Money, Notice, PageHeader, StatusBadge, TableWrap, td, th, statusLabel, STATUSES } from '@/features/admin/ui';
import { formatDateTime } from '@/utils/format';

const Stat = ({ label, value, hint }) => <div className="rounded-card bg-white p-4 shadow-card"><p className="text-xs font-semibold uppercase tracking-wide text-brown/60">{label}</p><p className="mt-1 text-2xl font-bold text-maroon-dark">{value}</p>{hint && <p className="text-xs text-brown/60">{hint}</p>}</div>;

export default function AdminDashboard() {
  const { data, loading, error } = useFetch(getDashboard);
  if (loading && !data) return <Loading />;
  if (!data) return <Notice notice={{ type: 'err', text: error || 'Could not load the dashboard.' }} />;
  const max = Math.max(1, ...data.last7Days.map((d) => Number(d.revenue)));
  return (
    <>
      <PageHeader title="Dashboard" />
      {data.paymentsToVerify > 0 && (
        <Link to="/admin/orders?payment=SUBMITTED" className="mb-4 block rounded-card border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900">{data.paymentsToVerify} UPI {data.paymentsToVerify === 1 ? 'payment is' : 'payments are'} waiting to be verified. Tap to check.</Link>
      )}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
        <Stat label="Products" value={data.totalProducts} /><Stat label="Categories" value={data.totalCategories} />
        <Stat label="Orders" value={data.totalOrders} /><Stat label="New orders" value={data.newOrders} />
        <Stat label="Revenue" value={<Money value={data.revenue} />} hint="Excludes cancelled" /><Stat label="Delivered" value={<Money value={data.deliveredRevenue} />} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[2fr_1fr]">
        <section className="rounded-card bg-white p-4 shadow-card">
          <h2 className="text-lg font-bold text-maroon-dark">Last 7 days</h2>
          <div className="mt-4 flex h-44 gap-2" role="img" aria-label="Revenue for the last 7 days">
            {data.last7Days.map((d) => (
              <div key={d.date} className="flex h-full flex-1 flex-col" title={`${d.date}: ₹${d.revenue} · ${d.orders} orders`}>
                <div className="flex min-h-0 flex-1 flex-col justify-end">
                  <span className="mb-1 text-center text-[10px] text-brown/70">{Number(d.revenue) > 0 ? `₹${Number(d.revenue)}` : ''}</span>
                  <div data-testid="bar" className="w-full rounded-t bg-gold" style={{ height: `${Math.max(3, (Number(d.revenue) / max) * 80)}%` }} />
                </div>
                <span className="mt-1 text-center text-[10px] text-brown/70">{d.date.slice(5)}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-card bg-white p-4 shadow-card">
          <h2 className="text-lg font-bold text-maroon-dark">Orders by status</h2>
          <ul className="mt-3 space-y-2">{STATUSES.map((s) => <li key={s} className="flex items-center justify-between text-sm"><span>{statusLabel(s)}</span><strong>{data.ordersByStatus[s] ?? 0}</strong></li>)}</ul>
        </section>
      </div>
      {data.lowStock?.length > 0 && (
        <section className="mt-6 rounded-card bg-white p-4 shadow-card">
          <div className="flex items-center justify-between"><h2 className="text-lg font-bold text-maroon-dark">Low stock</h2><Link to="/admin/products" className="text-sm text-maroon hover:underline">Update stock</Link></div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{data.lowStock.map((p) => <li key={p.id} className="flex items-center justify-between rounded-lg bg-ivory px-3 py-2 text-sm"><span>{p.name}</span><strong className="text-red-600">{p.stock === 0 ? 'Out' : `${p.stock} kg`}</strong></li>)}</ul>
        </section>
      )}
      <section className="mt-6">
        <div className="mb-2 flex items-center justify-between"><h2 className="text-lg font-bold text-maroon-dark">Recent orders</h2><Link to="/admin/orders" className="text-sm text-maroon hover:underline">View all</Link></div>
        {data.recentOrders.length === 0 ? <p className="rounded-card bg-white p-6 text-center text-sm text-brown/70 shadow-card">No orders yet.</p> : (
          <TableWrap>
            <thead><tr><th className={th}>Order</th><th className={th}>Customer</th><th className={th}>Total</th><th className={th}>Status</th><th className={th}>Placed</th></tr></thead>
            <tbody className="divide-y divide-gold/10">{data.recentOrders.map((o) => <tr key={o.id}><td className={td}>{o.orderNumber}</td><td className={td}>{o.customerName}</td><td className={td}><Money value={o.total} /></td><td className={td}><StatusBadge status={o.status} /></td><td className={td}>{formatDateTime(o.createdAt)}</td></tr>)}</tbody>
          </TableWrap>
        )}
      </section>
    </>
  );
}