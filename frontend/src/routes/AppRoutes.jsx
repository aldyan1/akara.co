import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Layouts
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';

// Customer Pages
import Home from '../pages/home/Home';
import Pria from '../pages/pria/Pria';
import Wanita from '../pages/wanita/Wanita';
import Unisex from '../pages/unisex/Unisex';
import Promo from '../pages/promo/Promo';
import ProductDetail from '../pages/product-detail/ProductDetail';
import Cart from '../pages/cart/Cart';
import Checkout from '../pages/checkout/Checkout';
import Login from '../pages/login/Login';
import Register from '../pages/register/Register';
import Profile from '../pages/profile/Profile';
import Orders from '../pages/orders/Orders';
import Wishlist from '../pages/wishlist/Wishlist';
import About from '../pages/about/About';
import Contact from '../pages/contact/Contact';
import NotFound from '../pages/not-found/NotFound';

// Admin Pages
import AdminDashboard from '../pages/admin/dashboard/Dashboard';
import AdminProducts from '../pages/admin/products/Products';
import AdminCategories from '../pages/admin/categories/Categories';
import AdminPromos from '../pages/admin/promos/Promos';
import AdminBanners from '../pages/admin/banners/Banners';
import AdminOrders from '../pages/admin/orders/Orders';
import AdminCustomers from '../pages/admin/customers/Customers';
import AdminReports from '../pages/admin/reports/Reports';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Customer Route Wrapper */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="pria" element={<Pria />} />
        <Route path="wanita" element={<Wanita />} />
        <Route path="unisex" element={<Unisex />} />
        <Route path="promo" element={<Promo />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="profile" element={<Profile />} />
        <Route path="orders" element={<Orders />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Admin Route Wrapper */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="promos" element={<AdminPromos />} />
        <Route path="banners" element={<AdminBanners />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="reports" element={<AdminReports />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
