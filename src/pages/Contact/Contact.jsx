import { useState } from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/ui/Button';
import { SITE } from '@/constants/site';
import { sendMessage } from '@/utils/whatsapp';
import { useLang } from '@/i18n/LanguageContext';

export default function Contact() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', message: '' });
  const input = 'w-full rounded-lg border border-gold/50 bg-white px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-gold';
  return (
    <div className="container-x section-y">
      <SectionHeading as="h1" title="Contact Us" subtitle="Call or send us a WhatsApp message" />
      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-4">
          <li className="flex items-center gap-3"><Phone className="text-gold-dark" /><a href={SITE.phoneHref} className="hover:underline">{SITE.phone}</a></li>
          <li className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-gold-dark" />{SITE.address}</li>
          <li className="flex items-center gap-3"><Instagram className="text-gold-dark" /><a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:underline">@vaigai_snacks</a></li>
        </ul>
        <form onSubmit={(e) => { e.preventDefault(); sendMessage(form); }} className="space-y-3">
          <input required placeholder={t('Your name')} aria-label={t('Name')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
          <textarea required rows="4" placeholder={t('Message')} aria-label={t('Message')} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={input} />
          <Button variant="green">{t('Send on WhatsApp')}</Button>
        </form>
      </div>
      <div className="mt-10 overflow-hidden rounded-card border border-gold/40 shadow-card">
        <iframe title={t('Vaigai Snacks location')} src={SITE.mapEmbed} width="100%" height="380" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </div>
  );
}