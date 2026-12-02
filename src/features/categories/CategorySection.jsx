import CategoryCard from '@/components/cards/CategoryCard';
import SectionHeading from '@/components/common/SectionHeading';
import { Stagger, StaggerItem } from '@/components/animations/Stagger';
import { useCategories } from '@/hooks/useCategories';

export default function CategorySection({ headingAs = 'h2' }) {
  const { categories, loading } = useCategories();
  return (
    <section className="section-y container-x">
      <SectionHeading as={headingAs} title="Our Categories" subtitle="Murukku, mixture, sev and kadala varieties" />
      {loading ? (
        <div className="grid grid-cols-3 gap-3 sm:gap-5" aria-busy>{[0, 1, 2].map((n) => <div key={n} className="h-32 animate-pulse rounded-card bg-ivory sm:h-48" />)}</div>
      ) : (
        <Stagger className="grid grid-cols-3 gap-3 sm:gap-5">
          {categories.map((c) => <StaggerItem key={c.slug}><CategoryCard category={c} /></StaggerItem>)}
        </Stagger>
      )}
    </section>
  );
}