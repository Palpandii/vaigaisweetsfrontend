export const ROUTES = {
  HOME: '/', SHOP: '/shop', PRODUCT: '/product/:slug', CATEGORIES: '/categories',
  CART: '/cart', CHECKOUT: '/checkout', TRACK: '/track', ABOUT: '/about', CONTACT: '/contact',
};
export const productPath = (slug) => `/product/${slug}`;
export const shopCategoryPath = (slug) => `/shop?category=${slug}`;