import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function FloatingOrnament({ className = '', delay = 0, size = 28 }) {
  return (
    <motion.span aria-hidden className={`pointer-events-none absolute text-gold/50 ${className}`} animate={{ y: [0, -14, 0], rotate: [0, 12, 0] }} transition={{ duration: 6, repeat: Infinity, delay, ease: 'easeInOut' }}>
      <Sparkles size={size} />
    </motion.span>
  );
}
