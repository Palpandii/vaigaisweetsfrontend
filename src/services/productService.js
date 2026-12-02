import api, { USE_API, assetUrl } from './api';
import { products, categories, testimonials, heroSlides, promoBanner } from './mockData';
import { filterProducts } from '@/utils/filters';

// With VITE_API_URL set these call the Spring Boot API; otherwise they use the local mock data.
const wait = (data, ms = 450) => new Promise((res) => setTimeout(() => res(data), ms));
const withImage = (p) => ({ ...p, image: assetUrl(p.image), gallery: (p.gallery || []).map(assetUrl) });

export const getProducts = (params = {}) => (USE_API
  ? api.get('/products', { params }).then((r) => r.data.map(withImage))
  : wait(filterProducts(products, params)));

export const getProductBySlug = (slug) => (USE_API
  ? api.get(`/products/${encodeURIComponent(slug)}`).then((r) => withImage(r.data)).catch((e) => (e.response?.status === 404 ? null : Promise.reject(e)))
  : wait(products.find((p) => p.slug === slug) || null));

export const getCategories = () => (USE_API
  ? api.get('/categories').then((r) => r.data.map((c) => ({ ...c, image: assetUrl(c.image) })))
  : wait(categories, 150));

export const getTestimonials = () => (USE_API ? api.get('/testimonials').then((r) => r.data) : wait(testimonials, 150));
export const createOrder = (payload) => api.post('/orders', payload).then((r) => r.data);
export const getBanners = () => (USE_API
  ? api.get('/banners').then((r) => r.data.map((b) => ({ ...b, image: assetUrl(b.image) })))
  : Promise.resolve([...heroSlides.map((s) => ({ ...s, placement: 'HERO' })), promoBanner]));
export const validateCoupon = (code, subtotal) => api.post('/coupons/validate', { code, subtotal }).then((r) => r.data);
export const trackOrder = (number, phone) => api.get('/orders/track', { params: { number, phone } }).then((r) => r.data);
export const getPaymentConfig = () => (USE_API ? api.get('/payment-config').then((r) => r.data).catch(() => ({ upiEnabled: false })) : Promise.resolve({ upiEnabled: false }));
export const submitPayment = (orderNumber, phone, reference) => api.post(`/orders/${encodeURIComponent(orderNumber)}/payment`, { phone, reference }).then((r) => r.data);
export const getDeliveryQuote = (pincode, subtotal) => api.get('/delivery/quote', { params: { pincode, subtotal } }).then((r) => r.data);