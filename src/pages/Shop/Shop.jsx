import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '@/components/common/Breadcrumb';
import ProductSearch from '@/features/products/ProductSearch';
import ProductSort from '@/features/products/ProductSort';
import ProductFilter from '@/features/products/ProductFilter';
import ProductGrid from '@/features/products/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { useWishlist } from '@/hooks/useWishlist';
import { useLang } from '@/i18n/LanguageContext';

export default function Shop() {
  const { t } = useLang();
  const [params, setParams] = useSearchParams();
  const { ids } = useWishlist();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const sort = params.get('sort') || 'popular';
  const onlyWishlist = params.get('wishlist') === '1';
  const set = (key, val) => { const n = new URLSearchParams(params); val ? n.set(key, val) : n.delete(key); setParams(n, { replace: true }); };
  const { data, loading } = useProducts({ q, category, sort });
  const list = onlyWishlist ? data?.filter((p) => ids.includes(p.id)) : data;

  return (
    <div className="container-x section-y">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: onlyWishlist ? 'Wishlist' : 'Shop' }]} />
      <h1 className="mb-6 text-3xl font-bold text-maroon-dark">{onlyWishlist ? t('Your Wishlist') : t('Shop All Snacks')}</h1>
      <div className="mb-4 grid gap-3 md:grid-cols-[1fr_auto]"><ProductSearch value={q} onChange={(v) => set('q', v)} /><ProductSort value={sort} onChange={(v) => set('sort', v)} /></div>
      <div className="mb-6"><ProductFilter value={category} onChange={(v) => set('category', v)} /></div>
      <ProductGrid products={list} loading={loading} />
    </div>
  );
}