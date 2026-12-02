import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({ value, onChange, min = 1, max = Infinity, className = '' }) {
  const btn = 'flex h-6 w-6 items-center justify-center rounded-full text-maroon transition hover:bg-maroon hover:text-white disabled:opacity-40';
  return (
    <div className={`inline-flex items-center gap-3 rounded-pill border border-gold/50 px-2 py-1 ${className}`}>
      <button type="button" aria-label="Decrease quantity" className={btn} disabled={value <= min} onClick={() => onChange(value - 1)}><Minus size={14} /></button>
      <span className="min-w-4 text-center text-sm font-semibold" aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" className={btn} disabled={value >= max} onClick={() => onChange(value + 1)}><Plus size={14} /></button>
    </div>
  );
}