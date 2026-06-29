import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, LogOut, Package, ShieldAlert, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItemsCount, alertMessage, setAlertMessage } = useCart();
  const { wishlistItems, wishlistAlert, setWishlistAlert } = useWishlist();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/pria?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleNavClick = (path) => {
    navigate(path);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active-link' : '';
  };

  return (
    <header className="navbar-container">
      {/* Top Banner */}
      <div className="announcement-bar">
        <span>WELCOME TO AKARA.CO STORE</span>
        <span className="divider">|</span>
        <span>Your satisfaction is our priority</span>
      </div>

      {/* Main Navbar */}
      <div className="main-nav-wrapper">
        <div className="container nav-content">
          {/* Hamburger Menu Icon (Mobile & Tablet) */}
          <button className="mobile-menu-toggle" onClick={() => setSidebarOpen(true)} aria-label="Open menu">
            <Menu size={24} />
          </button>

          {/* Logo */}
          <Link to="/" className="brand-logo">
            <span className="brand-name">AKARA.CO</span>
            <span className="brand-sub">EYEWEAR</span>
          </Link>

          {/* Nav Links */}
          <nav className="nav-links">
            <Link to="/" className={isActive('/')}>BERANDA</Link>
            <Link to="/pria" className={isActive('/pria')}>PRIA</Link>
            <Link to="/wanita" className={isActive('/wanita')}>WANITA</Link>
            <Link to="/unisex" className={isActive('/unisex')}>UNISEX</Link>
            <Link to="/about" className={isActive('/about')}>TENTANG KAMI</Link>
            <Link to="/contact" className={isActive('/contact')}>KONTAK</Link>
            <Link to="/promo" className={`promo-link ${isActive('/promo')}`}>
              PROMO <span className="badge-hot">HOT</span>
            </Link>
          </nav>

          {/* Search Box */}
          <form className="search-bar-form" onSubmit={handleSearchSubmit}>
            <div className="search-input-wrapper">
              <input
                type="text"
                placeholder="Cari kacamata..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Action Icons */}
          <div className="nav-actions">
            {/* Wishlist */}
            <Link to="/wishlist" className="action-item" title="Wishlist">
              <div className="icon-badge-wrapper">
                <Heart size={22} className={wishlistItems.length > 0 ? 'filled-heart' : ''} />
                {wishlistItems.length > 0 && (
                  <span className="badge-count">{wishlistItems.length}</span>
                )}
              </div>
              <span className="action-label">Wishlist</span>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="action-item" title="Keranjang">
              <div className="icon-badge-wrapper">
                <ShoppingBag size={22} />
                {totalItemsCount > 0 && (
                  <span className="badge-count bg-accent">{totalItemsCount}</span>
                )}
              </div>
              <span className="action-label">Keranjang</span>
            </Link>

            {/* Profile Dropdown */}
            <div className="profile-action-wrapper">
              {user ? (
                <div 
                  className="action-item cursor-pointer"
                  onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                >
                  <div className="user-avatar-wrapper">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.full_name} className="avatar-img" />
                    ) : (
                      <User size={22} />
                    )}
                  </div>
                  <span className="action-label text-ellipsis">{user.full_name.split(' ')[0]}</span>
                  
                  {showProfileDropdown && (
                    <div className="profile-dropdown-menu">
                      <div className="dropdown-user-info">
                        <p className="user-name">{user.full_name}</p>
                        <p className="user-role">{user.role === 'admin' ? 'Administrator' : 'Pelanggan'}</p>
                      </div>
                      <hr className="dropdown-divider" />
                      
                      {user.role === 'admin' && (
                        <Link to="/admin/dashboard" className="dropdown-item">
                          <Package size={16} /> Admin Panel
                        </Link>
                      )}
                      
                      <Link to="/profile" className="dropdown-item">
                        <User size={16} /> Profil Saya
                      </Link>
                      <Link to="/orders" className="dropdown-item">
                        <Package size={16} /> Pesanan Saya
                      </Link>
                      <hr className="dropdown-divider" />
                      <button onClick={logout} className="dropdown-item text-error">
                        <LogOut size={16} /> Keluar
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="action-item" title="Masuk">
                  <User size={22} />
                  <span className="action-label">Masuk</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Global Alerts Popup */}
      {alertMessage && (
        <div className="global-toast alert-warning">
          <div className="toast-content">
            <ShieldAlert size={18} />
            <span>{alertMessage}</span>
          </div>
          <button className="toast-close" onClick={() => setAlertMessage(null)}>×</button>
        </div>
      )}

      {wishlistAlert && (
        <div className="global-toast alert-warning">
          <div className="toast-content">
            <ShieldAlert size={18} />
            <span>{wishlistAlert}</span>
          </div>
          <button className="toast-close" onClick={() => setWishlistAlert(null)}>×</button>
        </div>
      )}

      {/* Mobile/Tablet Sidebar Drawer */}
      <div className={`sidebar-drawer ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>
        <div className="sidebar-content">
          <div className="sidebar-header">
            <Link to="/" className="brand-logo" onClick={() => setSidebarOpen(false)}>
              <span className="brand-name">AKARA.CO</span>
              <span className="brand-sub">EYEWEAR</span>
            </Link>
            <button className="sidebar-close-btn" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          
          <nav className="sidebar-nav-links">
            <Link to="/" className={isActive('/')} onClick={() => setSidebarOpen(false)}>BERANDA</Link>
            <Link to="/pria" className={isActive('/pria')} onClick={() => setSidebarOpen(false)}>PRIA</Link>
            <Link to="/wanita" className={isActive('/wanita')} onClick={() => setSidebarOpen(false)}>WANITA</Link>
            <Link to="/unisex" className={isActive('/unisex')} onClick={() => setSidebarOpen(false)}>UNISEX</Link>
            <Link to="/about" className={isActive('/about')} onClick={() => setSidebarOpen(false)}>TENTANG KAMI</Link>
            <Link to="/contact" className={isActive('/contact')} onClick={() => setSidebarOpen(false)}>KONTAK</Link>
            <Link to="/promo" className={`promo-link ${isActive('/promo')}`} onClick={() => setSidebarOpen(false)}>
              PROMO <span className="badge-hot">HOT</span>
            </Link>
          </nav>

          <div className="sidebar-footer">
            <p className="sidebar-footer-text">© {new Date().getFullYear()} AKARA.CO. All rights reserved.</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
