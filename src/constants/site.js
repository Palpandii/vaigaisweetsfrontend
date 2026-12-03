import { ROUTES } from './routes';

export const SITE = {
  name: 'Vaigai Snacks', tagline: 'Ponnamaravathy, Pudukkottai', slogan: 'Crisp, fresh snacks by the kilo...',
  phone: '+91 98426 28457',
  phoneHref: 'tel:+919842628457',
  fssai: '22422159000003', // FSSAI Registration Number
  address: '860/A, JJ Nagar, Ponnamaravathy, Pudukkottai District, Tamil Nadu',
  instagram: 'https://www.instagram.com/vaigai_snacks',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.972379702087!2d78.54015167479733!3d10.263808989855427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00850019787fad%3A0xc02251ca27202001!2sVaigai%20Snacks!5e0!3m2!1sen!2sin!4v1795916209791!5m2!1sen!2sin',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919842628457',
  // Delivery charges are not fixed yet: they are confirmed with the customer on WhatsApp / phone.
  shippingFee: 0,
};
export const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Shop', to: ROUTES.SHOP },
  { label: 'Categories', to: ROUTES.CATEGORIES, dropdown: true },
  { label: 'Track Order', to: ROUTES.TRACK },
  { label: 'About Us', to: ROUTES.ABOUT },
  { label: 'Contact', to: ROUTES.CONTACT },
];
export const SORT_OPTIONS = [
  { value: 'popular', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];