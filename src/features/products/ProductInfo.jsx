import { useState } from 'react';
import { MessageCircle, ShoppingCart } from 'lucide-react';
import { orderProduct } from '@/utils/whatsapp';
import Rating from '@/components/common/Rating';
import Button from '@/components/ui/Button';
import QuantitySelector from '@/components/ui/QuantitySelector';
import WishlistButton from '@/features/wishlist/WishlistButton';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/format';
import { stockState } from '@/utils/stock';
import { useLang } from '@/i18n/LanguageContext';

export default function ProductInfo({ product }) {
  const { t } = useLang();
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const stock = stockState(product);
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3"><h1 className="text-2xl font-bold leading-tight text-maroon-dark sm:text-3xl md:text-display-lg">{t(product.name)}</h1><WishlistButton id={product.id} className="shrink-0 border border-gold/50" /></div>
      <Rating value={product.rating} count={product.reviews} size={16} />
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1"><span className="text-2xl font-bold text-maroon-dark sm:text-3xl">{formatCurrency(product.price)}</span>{product.oldPrice ? <s className="text-brown/50">{formatCurrency(product.oldPrice)}</s> : null}<span className="text-sm text-brown/70">{t('per {weight}', { weight: product.weight })}</span></p>
      {stock.out && <p className="font-semibold text-red-600">{t('Currently out of stock')}</p>}
      {stock.low && <p className="font-semibold text-red-600">{t('Only {n} kg left', { n: product.stock })}</p>}
      <p className="max-w-prose text-sm leading-relaxed sm:text-base">{t(product.description)}</p>
      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <QuantitySelector value={qty} onChange={setQty} max={stock.max} className="self-start sm:self-auto" />
        <Button variant="maroon" size="lg" className="w-full sm:w-auto" disabled={stock.out} onClick={() => addItem(product, qty)}><ShoppingCart size={18} />{stock.out ? t('Out of stock') : t('Add to Cart · {price}', { price: formatCurrency(product.price * qty) })}</Button>
        <Button variant="green" size="lg" className="w-full sm:w-auto" disabled={stock.out} onClick={() => orderProduct(product, qty)}><MessageCircle size={18} />{t('Order on WhatsApp')}</Button>
      </div>
    </div>
  );
}