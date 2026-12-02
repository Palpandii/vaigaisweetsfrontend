// Vaigai Snacks price list. Every price is for 1 kg. Edit prices / add items here.
const SHORT = {
  murukku: 'Crunchy murukku, sold per kg',
  'mixture-sev': 'Crisp and tasty, perfect with tea',
  kadalai: 'Roasted and fried kadala varieties',
};
const p = (id, name, category, price, emoji) => ({
  id, slug: id, name, short: SHORT[category], category, price, oldPrice: null, rating: null, reviews: 0, emoji, badge: null, weight: '1 kg',
  image: `/images/products/${id}.jpg`,
  description: `${name} from Vaigai Snacks, Pudukkottai. ₹${price} per 1 kg. Add it to your cart and send the order on WhatsApp, or call us to order.`,
});

export const categories = [
  { slug: 'murukku', name: 'Murukku', emoji: '🌀' },
  { slug: 'mixture-sev', name: 'Mixture & Sev', emoji: '🍘' },
  { slug: 'kadalai', name: 'Kadala & Peanuts', emoji: '🥜' },
];
export const products = [
  p('mixture', 'Mixture', 'mixture-sev', 150, '🍘'),
  p('sev', 'Sev', 'mixture-sev', 150, '🥨'),
  p('boondi', 'Boondi', 'mixture-sev', 160, '🟡'),
  p('ola-pakoda', 'Ola Pakoda', 'mixture-sev', 150, '🌿'),
  p('arumbu', 'Arumbu', 'mixture-sev', 150, '🌾'),
  p('masala-peanut', 'Masala Peanut', 'kadalai', 200, '🥜'),
  p('kadala-parupu', 'Kadala Parupu', 'kadalai', 150, '🫘'),
  p('varutha-kadala', 'Varutha Kadala', 'kadalai', 200, '🥜'),
  p('uppu-kadala', 'Uppu Kadala', 'kadalai', 150, '🧂'),
  p('ennai-kadala', 'Ennai Kadala', 'kadalai', 150, '🥜'),
  p('arumbu-murukku', 'Arumbu Murukku', 'murukku', 150, '🌀'),
  p('kara-murukku', 'Kara Murukku', 'murukku', 150, '🌶️'),
  p('thenkulal', 'Thenkulal', 'murukku', 150, '🌀'),
  p('garlic-murukku', 'Garlic Murukku', 'murukku', 150, '🧄'),
];
// Add real customer reviews here (id, name, rating 1-5, text). While empty, the reviews section is hidden.
export const testimonials = [];
export const promoBanner = { id: 'promo', placement: 'PROMO', title: 'Snacks by the Kilo', text: 'Murukku, mixture, sev and kadala varieties, every item priced per 1 kg.', emoji: '🍘', image: '/images/banner.jpg' };
export const heroSlides = [
  { id: 1, title: 'Crunchy Murukku,', accent: 'Made to Munch', text: 'Arumbu, Kara, Thenkulal and Garlic murukku, all at ₹150 per kg.', emoji: '🌀', image: '/images/hero-1.jpg' },
  { id: 2, title: 'Mixture, Sev & More,', accent: 'Tea-time Favourites', text: 'Mixture, sev, boondi and ola pakoda, starting at ₹150 per kg.', emoji: '🍘', image: '/images/hero-2.jpg' },
  { id: 3, title: 'Roasted & Fried,', accent: 'Kadala Varieties', text: 'Masala peanut, kadala parupu, varutha, uppu and ennai kadala.', emoji: '🥜', image: '/images/hero-3.jpg' },
];
