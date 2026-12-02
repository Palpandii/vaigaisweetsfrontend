import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';
import { LanguageProvider } from '@/i18n/LanguageContext';
import AppRoutes from '@/routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider><WishlistProvider><CartProvider><AppRoutes /></CartProvider></WishlistProvider></LanguageProvider>
    </BrowserRouter>
  );
}