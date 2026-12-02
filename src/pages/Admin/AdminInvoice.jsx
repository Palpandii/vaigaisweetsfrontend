import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Printer } from 'lucide-react';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { SITE } from '@/constants/site';
import { errorMessage } from '@/services/api';
import { getOrder } from '@/services/adminService';
import { formatCurrency, formatDateTime } from '@/utils/format';

const payText = (o) => (o.paymentMethod === 'UPI' ? `UPI (${{ PENDING: 'unpaid', SUBMITTED: 'being verified', PAID: 'paid', FAILED: 'not received' }[o.paymentStatus]})` : `Cash on delivery${o.paymentStatus === 'PAID' ? ' (paid)' : ''}`);

export default function AdminInvoice() {
    const { user } = useAdminAuth();
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) return undefined;
        let live = true;
        getOrder(id).then((o) => live && setOrder(o)).catch((e) => live && setError(errorMessage(e)));
        document.title = `Invoice ${id} · Vaigai Snacks`;
        return () => { live = false; };
    }, [id, user]);

    if (!user) return <Navigate to="/admin/login" replace />;
    if (error) return <p role="alert" className="p-10 text-center text-red-700">{error}</p>;
    if (!order) return <p className="p-10 text-center text-sm">Loading…</p>;
    const subtotal = order.items.reduce((s, i) => s + Number(i.lineTotal), 0);
    const cell = 'border-b border-gray-300 px-2 py-2';
    return (
        <div className="mx-auto max-w-3xl bg-white p-6 text-gray-900 print:p-0">
            <style>{'@media print { .no-print { display: none !important; } body { background: #fff !important; } }'}</style>
            <div className="no-print mb-4 flex items-center justify-between"><Link to="/admin/orders" className="inline-flex items-center gap-1 text-sm text-maroon hover:underline"><ArrowLeft size={14} />Back to orders</Link><button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white"><Printer size={16} />Print or save as PDF</button></div>
            <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-gray-800 pb-4">
                <div><h1 className="text-2xl font-bold">{SITE.name}</h1><p className="text-sm">{SITE.address}</p><p className="text-sm">Phone: {SITE.phone}</p></div>
                <div className="text-right text-sm"><p className="text-lg font-bold">INVOICE</p><p>No: {order.orderNumber}</p><p>Date: {formatDateTime(order.createdAt)}</p></div>
            </header>
            <section className="mt-4 text-sm"><p className="font-semibold">Bill to</p><p>{order.customerName}</p><p>{order.address}, {order.pincode}</p><p>Phone: {order.phone}</p>{order.email && <p>{order.email}</p>}</section>
            <table className="mt-6 w-full text-sm">
                <thead><tr className="text-left"><th className={cell}>Item</th><th className={cell}>Price / kg</th><th className={cell}>Qty (kg)</th><th className={`${cell} text-right`}>Amount</th></tr></thead>
                <tbody>{order.items.map((i) => <tr key={i.productId}><td className={cell}>{i.name}</td><td className={cell}>{formatCurrency(i.unitPrice)}</td><td className={cell}>{i.quantity}</td><td className={`${cell} text-right`}>{formatCurrency(i.lineTotal)}</td></tr>)}</tbody>
                <tfoot>
                    <tr><td colSpan={3} className="px-2 py-1 text-right">Subtotal</td><td className="px-2 py-1 text-right">{formatCurrency(subtotal)}</td></tr>
                    {Number(order.discount) > 0 && <tr><td colSpan={3} className="px-2 py-1 text-right">Discount{order.couponCode ? ` (${order.couponCode})` : ''}</td><td className="px-2 py-1 text-right">-{formatCurrency(order.discount)}</td></tr>}
                    {Number(order.deliveryCharge) > 0 && <tr><td colSpan={3} className="px-2 py-1 text-right">Delivery</td><td className="px-2 py-1 text-right">{formatCurrency(order.deliveryCharge)}</td></tr>}
                    <tr className="font-bold"><td colSpan={3} className="border-t-2 border-gray-800 px-2 py-2 text-right">Total</td><td className="border-t-2 border-gray-800 px-2 py-2 text-right">{formatCurrency(order.total)}</td></tr>
                </tfoot>
            </table>
            <p className="mt-4 text-sm">Payment: {payText(order)}{order.upiReference ? `, reference ${order.upiReference}` : ''}</p>
            <p className="mt-8 text-center text-sm text-gray-600">Thank you for shopping with {SITE.name}!</p>
        </div>
    );
}