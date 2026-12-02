import { useLang } from '@/i18n/LanguageContext';

const OPTIONS = [
    { code: 'en', label: 'EN' },
    { code: 'ta', label: 'தமிழ்' },
];

export default function LanguageSwitcher({ className = '' }) {
    const { lang, setLang, t } = useLang();

    return (
        <div
            role="group"
            aria-label={t('Language')}
            className={`inline-flex items-center gap-1 rounded-pill bg-white/10 p-1 ${className}`}
        >
            {OPTIONS.map((o) => {
                const active = lang === o.code;
                return (
                    <button
                        key={o.code}
                        type="button"
                        onClick={() => setLang(o.code)}
                        aria-pressed={active}
                        className={`rounded-pill px-3 py-1 text-xs font-semibold transition ${active ? 'bg-gold-light text-maroon-dark' : 'text-white/80 hover:text-white'
                            }`}
                    >
                        {o.label}
                    </button>
                );
            })}
        </div>
    );
}