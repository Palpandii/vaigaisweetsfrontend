import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import Rating from '@/components/common/Rating';
import Badge from '@/components/ui/Badge';
import QuantitySelector from '@/components/ui/QuantitySelector';
import Button from '@/components/ui/Button';
import WishlistButton from '@/features/wishlist/WishlistButton';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/format';
import { productPath } from '@/constants/routes';
import { stockState } from '@/utils/stock';
import { useLang } from '@/i18n/LanguageContext';

export default function ProductCard({ product }) {
  const { t } = useLang();
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();
  const stock = stockState(product);
  return (
    <article className="group flex h-full flex-col rounded-card bg-white p-2 shadow-card transition duration-base hover:-translate-y-1 hover:shadow-lift sm:p-2.5">
      <div className="relative overflow-hidden rounded-lg">
        <Link to={productPath(product.slug)} aria-label={t(product.name)}>
          <SmartImage src={product.image} alt={t(product.name)} emoji={product.emoji} className="aspect-[4/3] w-full transition duration-slow group-hover:scale-105" />
        </Link>
        {stock.out ? <Badge className="absolute left-2 top-2">{t('Out of stock')}</Badge> : product.badge && <Badge className="absolute left-2 top-2">{t(product.badge)}</Badge>}
        <WishlistButton id={product.id} className="absolute right-2 top-2" />
      </div>
      <div className="flex flex-1 flex-col gap-1 px-1 pb-1 pt-2.5 sm:pt-3">
        <Link to={productPath(product.slug)} className="line-clamp-2 min-h-[2.5rem] text-[13px] font-semibold leading-snug text-maroon-dark transition hover:text-maroon sm:text-sm">{t(product.name)}</Link>
        <p className="hidden line-clamp-1 text-[11px] text-brown/70 sm:block">{t(product.short)}</p>
        <div className="hidden sm:block"><Rating value={product.rating} count={product.reviews} /></div>
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0"><span className="text-sm font-bold text-maroon-dark sm:text-base">{formatCurrency(product.price)}</span>{product.oldPrice ? <s className="text-[11px] text-brown/50 sm:text-xs">{formatCurrency(product.oldPrice)}</s> : null}<span className="text-[11px] text-brown/70 sm:text-xs">/ {product.weight}</span></p>
        {stock.low && <p className="text-[11px] font-semibold text-red-600 sm:text-xs">{t('Only {n} kg left', { n: product.stock })}</p>}
        <QuantitySelector value={qty} onChange={setQty} max={stock.max} className="mt-1 self-center" />
        <Button variant="maroon" size="sm" className="mt-2 w-full" disabled={stock.out} onClick={() => { addItem(product, qty); setQty(1); }}><ShoppingCart size={14} />{stock.out ? t('Out of stock') : t('Add to Cart')}</Button>
      </div>
    </article>
  );
}