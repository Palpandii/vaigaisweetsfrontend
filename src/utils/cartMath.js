import { SITE } from '@/constants/site';

export function cartTotals(items) {
  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = items.length ? SITE.shippingFee : 0;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
