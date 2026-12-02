import SectionHeading from '@/components/common/SectionHeading';
import { SITE } from '@/constants/site';
import { useLang } from '@/i18n/LanguageContext';

export default function About() {
  const { t } = useLang();
  return (
    <div className="container-x section-y max-w-3xl">
      <SectionHeading as="h1" title="About Us" subtitle="Vaigai Snacks, Pudukkottai" />
      <p className="leading-loose">{t('Vaigai Snacks is based at {address}. We make murukku, mixture, sev, boondi, ola pakoda and a range of kadala snacks, all sold by the kilo.', { address: SITE.address })}</p>
      <p className="mt-4 leading-loose">{t('To order, add snacks to your cart and send the order on WhatsApp, or call us on')} <a className="font-semibold text-maroon hover:underline" href={SITE.phoneHref}>{SITE.phone}</a>.</p>
    </div>
  );
}