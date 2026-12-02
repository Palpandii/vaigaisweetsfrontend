export const formatCurrency = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
export const formatDateTime = (iso) => new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' });
export const formatCompact = (n) => (n >= 1000 ? `${Math.round(n / 1000)}k` : `${n}`);
