import ProductCard from '@/components/cards/ProductCard';
import LoadingSkeleton from '@/components/common/LoadingSkeleton';
import EmptyState from '@/components/common/EmptyState';
import { Stagger, StaggerItem } from '@/components/animations/Stagger';

export default function ProductGrid({ products, loading, cols = 'lg:grid-cols-4' }) {
  if (loading) return <LoadingSkeleton count={cols.includes('6') ? 6 : 8} />;
  if (!products?.length) return <EmptyState title="No snacks found" text="Try a different search or clear your filters." actionLabel="Browse all snacks" actionTo="/shop" />;
  return (
    <Stagger key={products.map((p) => p.id).join()} className={`grid grid-cols-2 gap-4 md:grid-cols-3 ${cols}`}>
      {products.map((p) => <StaggerItem key={p.id}><ProductCard product={p} /></StaggerItem>)}
    </Stagger>
  );
}
