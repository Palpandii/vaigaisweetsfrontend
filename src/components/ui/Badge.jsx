export default function Badge({ children, className = '' }) {
  return <span className={`rounded-pill bg-gold px-2.5 py-0.5 text-[10px] font-semibold text-maroon-dark ${className}`}>{children}</span>;
}
