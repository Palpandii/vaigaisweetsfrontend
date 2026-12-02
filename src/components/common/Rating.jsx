import { Star } from 'lucide-react';
import { formatCompact } from '@/utils/format';

// Shows nothing until a product actually has a rating.
export default function Rating({ value, count, size = 12 }) {
  if (!value) return null;
  return (
    <span className="inline-flex items-center gap-1 text-xs text-brown/80">
      <Star size={size} className="fill-gold text-gold" aria-hidden />
      {value}{count ? ` (${formatCompact(count)})` : ''}
    </span>
  );
}
