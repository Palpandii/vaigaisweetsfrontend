export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-card bg-white p-2 shadow-card">
      <div className="aspect-[4/3] rounded-lg bg-ivory" />
      <div className="mt-3 h-3 w-2/3 rounded bg-ivory" />
      <div className="mt-2 h-3 w-1/3 rounded bg-ivory" />
      <div className="mt-4 h-9 rounded-pill bg-ivory" />
    </div>
  );
}
export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}
    </div>
  );
}
