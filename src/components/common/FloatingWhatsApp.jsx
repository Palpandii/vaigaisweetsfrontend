import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { quickOrder } from '@/utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <motion.button aria-label="Order on WhatsApp" onClick={quickOrder} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: 'spring' }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }} className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lift sm:bottom-6 sm:right-6 sm:h-14 sm:w-14">
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30" aria-hidden />
      <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7" />
    </motion.button>
  );
}