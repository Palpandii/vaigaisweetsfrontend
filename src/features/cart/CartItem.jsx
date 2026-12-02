import { Trash2 } from 'lucide-react';
import SmartImage from '@/components/common/SmartImage';
import QuantitySelector from '@/components/ui/QuantitySelector';
import { useCart } from '@/hooks/useCart';
import { formatCurrency } from '@/utils/format';
import { useLang } from '@/i18n/LanguageContext';

export default function CartItem({ item }) {
  const { t } = useLang();
  const { setQty, removeItem } = useCart();
  return (
    <li className="flex gap-3 rounded-card bg-white p-3 shadow-card">
      <SmartImage src={item.image} alt={t(item.name)} emoji={item.emoji} className="h-20 w-20 rounded-lg" />
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex justify-between gap-2"><span className="text-sm font-semibold text-maroon-dark">{t(item.name)}</span>
          <button aria-label={t('Remove {name}', { name: t(item.name) })} onClick={() => removeItem(item.id)} className="text-brown/60 hover:text-red-600"><Trash2 size={16} /></button></div>
        <div className="flex items-center justify-between"><QuantitySelector value={item.qty} onChange={(n) => setQty(item.id, n)} /><span className="font-bold text-maroon-dark">{formatCurrency(item.price * item.qty)}</span></div>
      </div>
    </li>
  );
}