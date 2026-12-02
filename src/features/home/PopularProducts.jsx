import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import ProductGrid from '@/features/products/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { useLang } from '@/i18n/LanguageContext';

export default function PopularProducts() {
  const { t } = useLang();
  const { data, loading } = useProducts({ sort: 'popular', limit: 6 });
  return (
    <section className="container-x pb-section-sm">
      <SectionHeading align="left" title="Our Snacks" subtitle="Every item is priced per 1 kg"
        action={<Link to="/shop" className="flex items-center gap-1 text-sm font-medium text-maroon hover:underline">{t('View All')} <ArrowRight size={14} /></Link>} />
      <ProductGrid products={data} loading={loading} cols="lg:grid-cols-6" />
    </section>
  );
}