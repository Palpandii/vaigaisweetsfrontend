// Single source of truth for design tokens. Consumed by tailwind.config.js.
export const colors = {
  maroon: { DEFAULT: '#6b0f1a', dark: '#3f060d', light: '#8c1a2b' },
  gold: { DEFAULT: '#d9a441', light: '#f3cf7a', dark: '#a97a1f' },
  ivory: '#fbf1de',
  cream: '#fffaf0',
  brown: '#5c3a21',
};
// Playfair Display and Poppins have no Tamil letters, so Noto Sans Tamil is listed next for Tamil text.
export const fonts = { display: ['"Playfair Display"', '"Noto Sans Tamil"', 'serif'], body: ['Poppins', '"Noto Sans Tamil"', 'sans-serif'] };
export const fontSizes = {
  'display-xl': ['3.5rem', { lineHeight: '1.08' }],
  'display-lg': ['2.5rem', { lineHeight: '1.15' }],
  'display-md': ['1.75rem', { lineHeight: '1.2' }],
};
export const spacing = { section: '4.5rem', 'section-sm': '3rem' };
export const radii = { card: '1rem', xl2: '2.5rem', pill: '999px' };
export const shadows = {
  card: '0 6px 20px rgba(63,6,13,0.12)',
  lift: '0 14px 34px rgba(63,6,13,0.22)',
  gold: '0 6px 18px rgba(217,164,65,0.45)',
};
export const screens = { sm: '640px', md: '768px', lg: '1024px', xl: '1280px' };
export const durations = { fast: '150ms', base: '300ms', slow: '600ms' };