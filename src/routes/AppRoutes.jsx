import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout/MainLayout';
import AdminRoot from '@/layouts/AdminLayout/AdminRoot';
import AdminLayout from '@/layouts/AdminLayout/AdminLayout';
import { ROUTES } from '@/constants/routes';

const Home = lazy(() => import('@/pages/Home/Home'));
const Shop = lazy(() => import('@/pages/Shop/Shop'));
const ProductDetails = lazy(() => import('@/pages/ProductDetails/ProductDetails'));
const Categories = lazy(() => import('@/pages/Categories/Categories'));
const Cart = lazy(() => import('@/pages/Cart/Cart'));
const Checkout = lazy(() => import('@/pages/Checkout/Checkout'));
const About = lazy(() => import('@/pages/About/About'));
const TrackOrder = lazy(() => import('@/pages/TrackOrder/TrackOrder'));
const Contact = lazy(() => import('@/pages/Contact/Contact'));
const Legal = lazy(() => import('@/pages/Legal/Legal'));
const AdminLogin = lazy(() => import('@/pages/Admin/AdminLogin'));
const AdminDashboard = lazy(() => import('@/pages/Admin/AdminDashboard'));
const AdminProducts = lazy(() => import('@/pages/Admin/AdminProducts'));
const AdminCategories = lazy(() => import('@/pages/Admin/AdminCategories'));
const AdminOrders = lazy(() => import('@/pages/Admin/AdminOrders'));
const AdminCustomers = lazy(() => import('@/pages/Admin/AdminCustomers'));
const AdminDelivery = lazy(() => import('@/pages/Admin/AdminDelivery'));
const AdminInvoice = lazy(() => import('@/pages/Admin/AdminInvoice'));
const AdminCoupons = lazy(() => import('@/pages/Admin/AdminCoupons'));
const AdminBanners = lazy(() => import('@/pages/Admin/AdminBanners'));
const AdminReviews = lazy(() => import('@/pages/Admin/AdminReviews'));
const NotFound = lazy(() => import('@/pages/NotFound/NotFound'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminRoot />}>
        <Route path="login" element={<AdminLogin />} />
        <Route path="invoice/:id" element={<AdminInvoice />} />
        <Route element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="banners" element={<AdminBanners />} />
          <Route path="coupons" element={<AdminCoupons />} />
          <Route path="delivery" element={<AdminDelivery />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="reviews" element={<AdminReviews />} />
        </Route>
      </Route>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />
        <Route path={ROUTES.SHOP} element={<Shop />} />
        <Route path={ROUTES.PRODUCT} element={<ProductDetails />} />
        <Route path={ROUTES.CATEGORIES} element={<Categories />} />
        <Route path={ROUTES.CART} element={<Cart />} />
        <Route path={ROUTES.CHECKOUT} element={<Checkout />} />
        <Route path={ROUTES.TRACK} element={<TrackOrder />} />
        <Route path={ROUTES.ABOUT} element={<About />} />
        <Route path={ROUTES.CONTACT} element={<Contact />} />
        <Route path="/privacy" element={<Legal type="privacy" />} />
        <Route path="/terms" element={<Legal type="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}