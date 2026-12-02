import HeroSection from '@/features/home/HeroSection';
import CategorySection from '@/features/categories/CategorySection';
import PopularProducts from '@/features/home/PopularProducts';
import WhyChooseUs from '@/features/home/WhyChooseUs';
import GiftBanner from '@/features/home/GiftBanner';
import WhatsAppOrder from '@/features/home/WhatsAppOrder';
import Testimonials from '@/features/testimonials/Testimonials';
import CallToOrder from '@/features/home/CallToOrder';

export default function Home() {
  return <><HeroSection /><CategorySection /><PopularProducts /><WhyChooseUs /><GiftBanner /><WhatsAppOrder /><Testimonials /><CallToOrder /></>;
}
