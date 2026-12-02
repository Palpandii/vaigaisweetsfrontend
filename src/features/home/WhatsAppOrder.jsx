import { ArrowRight, MessageCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { quickOrder } from '@/utils/whatsapp';
import { useLang } from '@/i18n/LanguageContext';

export default function WhatsAppOrder() {
  const { t } = useLang();
  return (
    <section className="container-x -mt-5 relative z-10">
      <div className="flex flex-col items-center justify-between gap-4 rounded-xl2 border border-gold/40 bg-gradient-to-r from-ivory to-cream px-6 py-4 shadow-card sm:flex-row">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25d366] text-white"><MessageCircle /></span>
          <div><h3 className="font-display text-lg font-bold text-maroon-dark">{t('Quick Order via WhatsApp')}</h3><p className="text-xs">{t('Tell us what you need and we will confirm your order.')}</p></div>
        </div>
        <Button variant="green" onClick={quickOrder}>{t('Chat on WhatsApp')} <ArrowRight size={14} /></Button>
      </div>
    </section>
  );
}