import { MessageCircle, Phone } from 'lucide-react';
import Button from '@/components/ui/Button';
import { SITE } from '@/constants/site';
import { quickOrder } from '@/utils/whatsapp';
import { useLang } from '@/i18n/LanguageContext';

export default function CallToOrder() {
  const { t } = useLang();
  return (
    <section className="container-x pb-section-sm">
      <div className="rounded-card bg-ivory p-8 text-center shadow-card">
        <h2 className="text-2xl font-bold text-maroon-dark">{t('Ready to order?')}</h2>
        <p className="mt-1 text-sm">{t('Call or WhatsApp us on {phone}. We are at {address}.', { phone: SITE.phone, address: SITE.address })}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button variant="green" onClick={quickOrder}><MessageCircle size={16} />{t('WhatsApp')}</Button>
          <Button variant="maroon" href={SITE.phoneHref}><Phone size={16} />{t('Call {phone}', { phone: SITE.phone })}</Button>
        </div>
      </div>
    </section>
  );
}