import { Flower2 } from 'lucide-react';
import { useLang } from '@/i18n/LanguageContext';

/** `as` lets a page's main heading be an h1 while section headings stay h2. */
export default function SectionHeading({ title, subtitle, align = 'center', action, as: Tag = 'h2' }) {
  const { t } = useLang();
  if (align === 'left') {
    return (
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <Flower2 className="text-gold" size={34} aria-hidden />
          <div>
            <Tag className="text-2xl font-bold text-maroon-dark md:text-display-md">{t(title)}</Tag>
            {subtitle && <p className="text-sm text-brown/80">{t(subtitle)}</p>}
          </div>
        </div>
        {action}
      </div>
    );
  }
  return (
    <div className="mb-8 text-center">
      <Tag className="flex items-center justify-center gap-3 text-2xl font-bold text-maroon-dark md:text-display-lg">
        <span className="hidden h-px w-10 bg-gold sm:block" />{t(title)}<span className="hidden h-px w-10 bg-gold sm:block" />
      </Tag>
      {subtitle && <p className="mt-2 text-sm text-brown/80">{t(subtitle)}</p>}
    </div>
  );
}