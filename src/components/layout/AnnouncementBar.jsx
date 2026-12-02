import { SITE } from '@/constants/site';
import { useLang } from '@/i18n/LanguageContext';

export default function AnnouncementBar() {
  const { t } = useLang();
  return (
    <div className="bg-gold px-3 py-2 text-center text-[11px] font-medium leading-snug text-maroon-dark sm:px-4 sm:py-1.5 sm:text-xs">
      {t('All snacks sold per 1 kg · Order on WhatsApp or call')}{' '}
      <a href={SITE.phoneHref} className="whitespace-nowrap font-semibold underline">{SITE.phone}</a>
    </div>
  );
}