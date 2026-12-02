import { motion } from 'framer-motion';
import { ChefHat, MapPin, MessageCircle, Scale } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/animations/Stagger';
import { useLang } from '@/i18n/LanguageContext';

const items = [[Scale, 'Sold per kg', 'Simple, clear pricing'], [ChefHat, 'Wide Variety', 'Murukku, mixture, kadala & more'], [MessageCircle, 'Easy Ordering', 'WhatsApp or phone call'], [MapPin, 'Pudukkottai', 'Ponnamaravathy, JJ Nagar']];

export default function WhyChooseUs() {
  const { t } = useLang();
  return (
    <section className="border-y border-gold/30 bg-ivory py-8">
      <div className="container-x grid items-center gap-6 lg:grid-cols-[14rem_1fr]">
        <div className="text-center lg:text-left"><h2 className="text-2xl font-bold text-maroon-dark md:text-display-md">{t('Why Choose Us?')}</h2><p className="mt-1 text-sm text-brown/80">{t('Because you deserve the best')}</p></div>
        <Stagger className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-gold/40">
          {items.map(([I, title, sub]) => (
            <StaggerItem key={title}>
              <motion.div whileHover={{ y: -4 }} className="flex flex-col items-center px-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-white text-maroon shadow-card"><I size={22} /></span>
                <span className="mt-2 text-sm font-semibold text-maroon-dark">{t(title)}</span><span className="text-xs text-brown/80">{t(sub)}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}