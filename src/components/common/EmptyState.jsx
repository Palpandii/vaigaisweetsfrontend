import Button from '@/components/ui/Button';
import { useLang } from '@/i18n/LanguageContext';

export default function EmptyState({ emoji = '🍬', title, text, actionLabel, actionTo }) {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-md py-16 text-center">
      <div className="text-6xl">{emoji}</div>
      <h3 className="mt-4 text-2xl font-bold text-maroon-dark">{t(title)}</h3>
      <p className="mt-2 text-sm text-brown/80">{t(text)}</p>
      {actionLabel && <Button to={actionTo} variant="maroon" className="mt-6">{t(actionLabel)}</Button>}
    </div>
  );
}