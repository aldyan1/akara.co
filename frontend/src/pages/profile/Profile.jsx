import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Package, Heart, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import './Profile.css';

const Profile = () => {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email] = useState(user?.email || '');
  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setStatusMessage('');
    setLoading(true);

    try {
      await updateProfile({
        full_name: fullName,
        phone: phone
      });
      setStatusMessage('Profil berhasil diperbarui!');
      setTimeout(() => setStatusMessage(''), 3000);
    } catch (err) {
      setStatusMessage('Gagal memperbarui profil.');
    } finally {
      setLoading(false);
    }
  };

  // Auth Guard
  if (!user) {
    return (
      <div className="container profile-unauthorized text-center pt-80 pb-80">
        <h2>Akses Ditolak</h2>
        <p className="mt-10 mb-30 text-muted">Silakan masuk ke akun Anda terlebih dahulu untuk melihat profil.</p>
        <Link to="/login" className="btn-primary">Masuk Sekarang</Link>
      </div>
    );
  }

  return (
    <div className="profile-page-container container">
      <h1 className="profile-page-title">AKUN SAYA</h1>

      <div className="profile-page-layout">
        {/* Sidebar Nav */}
        <aside className="profile-sidebar-nav">
          <div className="profile-brief-info">
            <img src={user.avatar} alt={user.full_name} className="profile-avatar-large" />
            <div className="brief-details">
              <h4>{user.full_name}</h4>
              <p>{user.email}</p>
            </div>
          </div>
          
          <nav className="profile-sidebar-links">
            <Link to="/profile" className="profile-nav-link active">
              <User size={18} /> <span>Profil Saya</span>
            </Link>
            <Link to="/orders" className="profile-nav-link">
              <Package size={18} /> <span>Pesanan Saya</span>
            </Link>
            <Link to="/wishlist" className="profile-nav-link">
              <Heart size={18} /> <span>Wishlist</span>
            </Link>
            <hr className="nav-divider" />
            <button onClick={handleLogout} className="profile-logout-btn">
              <LogOut size={18} /> <span>Keluar</span>
            </button>
          </nav>
        </aside>

        {/* Content Box */}
        <main className="profile-content-box">
          <h3>PROFIL SAYA</h3>
          <p className="subtitle">Kelola informasi profil Anda untuk mengontrol detail akun Anda.</p>
          <hr className="divider" />

          {statusMessage && (
            <div className="profile-status-alert">
              <ShieldCheck size={18} />
              <span>{statusMessage}</span>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="profile-form">
            <div className="form-group-profile">
              <label>Alamat Email (Tidak dapat diubah)</label>
              <input type="email" value={email} disabled className="disabled-input" />
            </div>

            <div className="form-group-profile">
              <label>Nama Lengkap *</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required 
              />
            </div>

            <div className="form-group-profile">
              <label>Nomor HP *</label>
              <input 
                type="tel" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required 
              />
            </div>

            <button 
              type="submit" 
              className="btn-accent mt-10 w-fit"
              disabled={loading}
            >
              {loading ? 'MENYIMPAN...' : 'SIMPAN PERUBAHAN'}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default Profile;
