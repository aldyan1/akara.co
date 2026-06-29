import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Glasses, 
  FolderOpen, 
  Tag, 
  Image, 
  ShoppingBag, 
  Users, 
  BarChart3, 
  ArrowLeft, 
  LogOut 
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import './AdminLayout.css';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active-menu' : '';
  };

  // Guard: if user is not admin, redirect to home
  if (!user || user.role !== 'admin') {
    return (
      <div className="unauthorized-container">
        <div className="unauthorized-box">
          <h2>Akses Ditolak</h2>
          <p>Anda tidak memiliki hak akses administrator untuk melihat halaman ini.</p>
          <Link to="/" className="btn-primary">Kembali ke Beranda</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-brand">
          <Link to="/" className="brand-logo">
            <span className="brand-name">AKARA.CO</span>
            <span className="brand-sub">ADMINISTRATOR</span>
          </Link>
        </div>

        <nav className="sidebar-nav">
          <Link to="/admin/dashboard" className={`sidebar-link ${isActive('/admin/dashboard')}`}>
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </Link>
          <Link to="/admin/products" className={`sidebar-link ${isActive('/admin/products')}`}>
            <Glasses size={18} />
            <span>Kelola Produk</span>
          </Link>
          <Link to="/admin/categories" className={`sidebar-link ${isActive('/admin/categories')}`}>
            <FolderOpen size={18} />
            <span>Kelola Kategori</span>
          </Link>
          <Link to="/admin/promos" className={`sidebar-link ${isActive('/admin/promos')}`}>
            <Tag size={18} />
            <span>Kelola Promo Banner</span>
          </Link>
          <Link to="/admin/banners" className={`sidebar-link ${isActive('/admin/banners')}`}>
            <Image size={18} />
            <span>Kelola Model Banner</span>
          </Link>
          <Link to="/admin/orders" className={`sidebar-link ${isActive('/admin/orders')}`}>
            <ShoppingBag size={18} />
            <span>Kelola Pesanan</span>
          </Link>
          <Link to="/admin/customers" className={`sidebar-link ${isActive('/admin/customers')}`}>
            <Users size={18} />
            <span>Kelola Pelanggan</span>
          </Link>
          <Link to="/admin/reports" className={`sidebar-link ${isActive('/admin/reports')}`}>
            <BarChart3 size={18} />
            <span>Laporan</span>
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button onClick={handleLogout} className="btn-sidebar-logout">
            <LogOut size={18} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main-wrapper">
        <header className="admin-header">
          <div className="header-left">
            <Link to="/" className="view-store-btn">
              <ArrowLeft size={16} /> Lihat Toko
            </Link>
          </div>
          <div className="header-right">
            <div className="admin-user-profile">
              <img src={user.avatar} alt={user.full_name} className="admin-avatar" />
              <div>
                <p className="admin-name">{user.full_name}</p>
                <p className="admin-role">Super Administrator</p>
              </div>
            </div>
          </div>
        </header>
        <main className="admin-content-flow">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
