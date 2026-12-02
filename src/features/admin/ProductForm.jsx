import { useState } from 'react';
import { errorMessage } from '@/services/api';
import { saveProduct } from '@/services/adminService';
import GalleryField from './GalleryField';
import ImageField from './ImageField';
import { btnSm, inputCls } from './ui';

const empty = { name: '', category: '', price: '', oldPrice: '', short: '', description: '', emoji: '', badge: '', weight: '1 kg', imageUrl: '', active: true, stock: '', gallery: [] };
const Field = ({ label, error, children, className = '' }) => <label className={`block text-sm font-medium ${className}`}>{label}{children}{error && <span role="alert" className="text-xs text-red-600">{error}</span>}</label>;

export default function ProductForm({ product, categories, onSaved, onClose }) {
  const [f, setF] = useState(product ? {
    name: product.name, category: product.category, price: String(product.price), oldPrice: product.oldPrice ? String(product.oldPrice) : '',
    short: product.short || '', description: product.description || '', emoji: product.emoji || '', badge: product.badge || '',
    weight: product.weight || '1 kg', imageUrl: product.image || '', active: product.active, stock: product.stock != null ? String(product.stock) : '', gallery: product.gallery || [],
  } : { ...empty, category: categories[0]?.slug || '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [uploadingMain, setUploadingMain] = useState(false);
  const [uploadingMore, setUploadingMore] = useState(false);
  const uploading = uploadingMain || uploadingMore;
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const validate = () => {
    const e = {};
    const price = Number(f.price);
    if (f.name.trim().length < 2) e.name = 'Enter the product name';
    if (!f.category) e.category = 'Choose a category';
    if (!(price > 0)) e.price = 'Enter a price above 0';
    if (f.oldPrice && !(Number(f.oldPrice) > price)) e.oldPrice = 'Old price must be higher than the price';
    if (f.stock !== '' && !(Number.isInteger(Number(f.stock)) && Number(f.stock) >= 0)) e.stock = 'Enter a whole number, or leave blank';
    if (f.imageUrl && !/^(\/|https?:\/\/)/.test(f.imageUrl)) e.imageUrl = 'Must start with / or http(s)://';
    return e;
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setBusy(true);
    setFormError('');
    try {
      await saveProduct(product?.id, {
        name: f.name.trim(), category: f.category, price: Number(f.price), oldPrice: f.oldPrice ? Number(f.oldPrice) : null,
        short: f.short, description: f.description, emoji: f.emoji, badge: f.badge, weight: f.weight, imageUrl: f.imageUrl, active: f.active, stock: f.stock === '' ? null : Number(f.stock), gallery: f.gallery,
      });
      onSaved(product ? 'Product updated' : 'Product added');
    } catch (err) { setFormError(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <form noValidate onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <Field label="Name" error={errors.name} className="sm:col-span-2"><input className={inputCls} value={f.name} onChange={set('name')} maxLength={120} /></Field>
      <Field label="Category" error={errors.category}>
        <select className={inputCls} value={f.category} onChange={set('category')}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
      </Field>
      <Field label="Weight / unit"><input className={inputCls} value={f.weight} onChange={set('weight')} maxLength={30} /></Field>
      <Field label="Price (₹)" error={errors.price}><input className={inputCls} type="number" min="0" step="0.01" inputMode="decimal" value={f.price} onChange={set('price')} /></Field>
      <Field label="Old price (₹, optional)" error={errors.oldPrice}><input className={inputCls} type="number" min="0" step="0.01" inputMode="decimal" value={f.oldPrice} onChange={set('oldPrice')} /></Field>
      <Field label="Stock (kg, optional)" error={errors.stock}><input className={inputCls} type="number" min="0" step="1" inputMode="numeric" value={f.stock} onChange={set('stock')} placeholder="Blank = not tracked" /></Field>
      <div />
      <Field label="Short line" className="sm:col-span-2"><input className={inputCls} value={f.short} onChange={set('short')} maxLength={200} /></Field>
      <Field label="Description" className="sm:col-span-2"><textarea className={inputCls} rows={3} value={f.description} onChange={set('description')} maxLength={1000} /></Field>
      <Field label="Emoji (shown without a photo)"><input className={inputCls} value={f.emoji} onChange={set('emoji')} maxLength={8} /></Field>
      <Field label="Badge (optional)"><input className={inputCls} value={f.badge} onChange={set('badge')} maxLength={40} placeholder="e.g. Bestseller" /></Field>
      <div className="sm:col-span-2"><ImageField value={f.imageUrl} onChange={(v) => setF((x) => ({ ...x, imageUrl: v }))} emoji={f.emoji || '🍬'} error={errors.imageUrl} onBusyChange={setUploadingMain} hint="Remove the photo to show the emoji instead." /></div>
      <div className="sm:col-span-2"><GalleryField value={f.gallery} onChange={(v) => setF((x) => ({ ...x, gallery: v }))} emoji={f.emoji || '🍬'} onBusyChange={setUploadingMore} /></div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={f.active} onChange={set('active')} />Show on the website</label>
      {formError && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">{formError}</p>}
      <div className="flex justify-end gap-2 sm:col-span-2">
        <button type="button" className={btnSm} onClick={onClose}>Cancel</button>
        <button type="submit" disabled={busy || uploading} className="rounded-lg bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-light disabled:opacity-50">{busy ? 'Saving…' : 'Save product'}</button>
      </div>
    </form>
  );
}