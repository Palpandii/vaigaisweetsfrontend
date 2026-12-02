import { SITE } from '@/constants/site';
import { formatCurrency } from './format';

const open = (text) => window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');

export const sendMessage = ({ name = '', message = '' }) => open(`Hi, this is ${name}.\n${message}`);
export const quickOrder = () => open('Hi, I would like to place an order.');
export const orderProduct = (p, qty) => open(`Hi, I want to order:\n${p.name} x ${qty} kg = ${formatCurrency(p.price * qty)}`);
export const orderCart = (items, total, c = {}, orderNumber, discount = 0, payment = '', delivery = 0) => open([
  orderNumber ? `Hi Vaigai Snacks, I placed order ${orderNumber} (prices per kg):` : 'Hi Vaigai Snacks, I want to place this order (prices per kg):',
  ...items.map((i) => `- ${i.name} x ${i.qty} kg = ${formatCurrency(i.price * i.qty)}`),
  ...(Number(discount) > 0 ? [`Discount: -${formatCurrency(discount)}`] : []),
  ...(Number(delivery) > 0 ? [`Delivery: ${formatCurrency(delivery)}`] : []),
  `Total: ${formatCurrency(total)}`,
  ...(payment ? [`Payment: ${payment}`] : []),
  `Name: ${c.name || ''}`, `Mobile: ${c.phone || ''}`, `Address: ${c.address || ''} ${c.pincode || ''}`,
].join('\n'));