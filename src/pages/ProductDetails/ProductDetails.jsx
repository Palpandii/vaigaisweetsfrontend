import { useParams } from 'react-router-dom';
import Breadcrumb from '@/components/common/Breadcrumb';
import EmptyState from '@/components/common/EmptyState';
import ProductGallery from '@/features/products/ProductGallery';
import ProductInfo from '@/features/products/ProductInfo';
import ProductGrid from '@/features/products/ProductGrid';
import SectionHeading from '@/components/common/SectionHeading';
import { useAsync } from '@/hooks/useAsync';
import { useProducts } from '@/hooks/useProducts';
import { getProductBySlug } from '@/services/productService';
import { useLang } from '@/i18n/LanguageContext';

export default function ProductDetails() {
  const { t } = useLang();
  const { slug } = useParams();
  const { data: product, loading } = useAsync(() => getProductBySlug(slug), [slug]);
  const related = useProducts({ category: product?.category || '', limit: 4 });
  if (loading) return <div className="container-x py-32 text-center">{t('Loading…')}</div>;
  if (!product) return <EmptyState title="Product not found" text="This snack is no longer available." actionLabel="Back to shop" actionTo="/shop" />;
  return (
    <div className="container-x section-y">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: product.name }]} />
      <div className="grid gap-10 md:grid-cols-2"><ProductGallery key={product.id} product={product} /><ProductInfo product={product} /></div>
      <div className="mt-16"><SectionHeading title="You may also like" /><ProductGrid products={related.data?.filter((p) => p.id !== product.id)} loading={related.loading} /></div>
    </div>
  );
}