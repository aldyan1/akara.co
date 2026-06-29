import React, { useState } from 'react';
import { Truck, ShieldCheck, Award, Lock, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer-container">


      {/* Middle Footer Content */}
      <div className="middle-footer">
        <div className="container middle-footer-grid">
          {/* Brand Info */}
          <div className="footer-column brand-column">
            <h2 className="footer-brand-title">AKARA.CO</h2>
            <p className="brand-desc">
              Platform premium eyewear yang menyediakan berbagai macam pilihan kacamata dengan kualitas material terbaik dan desain minimalis elegan untuk menunjang gaya modern Anda.
            </p>
            
            <div className="brand-security-features">
              <div className="security-item">
                <span className="security-icon">💳</span>
                <div>
                  <h4>Bayar Aman</h4>
                  <p>Metode pembayaran terlengkap &amp; aman</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-icon">📦</span>
                <div>
                  <h4>Packing Aman</h4>
                  <p>Dengan bubble wrap berlapis tebal &amp; box kokoh</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-icon">⚡</span>
                <div>
                  <h4>Pengiriman Cepat</h4>
                  <p>Pesanan diproses &amp; dikirim di hari yang sama</p>
                </div>
              </div>
              <div className="security-item">
                <span className="security-icon">💬</span>
                <div>
                  <h4>Bantuan 24/7</h4>
                  <p>Customer service kami siap membantu kapan saja</p>
                </div>
              </div>
            </div>
          </div>

          {/* Links Column */}
          <div className="footer-column links-column">
            <h3>Navigasi</h3>
            <ul>
              <li><a href="/">Beranda</a></li>
              <li><a href="/pria">Kacamata Pria</a></li>
              <li><a href="/wanita">Kacamata Wanita</a></li>
              <li><a href="/unisex">Kacamata Unisex</a></li>
              <li><a href="/promo">Semua Promo</a></li>
              <li><a href="/about">Tentang Kami</a></li>
              <li><a href="/contact">Kontak</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="footer-column newsletter-column">
            <h3>Promo Eksklusif</h3>
            <p className="newsletter-subtitle">
              Dapatkan info terbaru mengenai koleksi produk baru &amp; promo menarik langsung ke email Anda.
            </p>
            
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Masukkan email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn-subscribe">
                  SUBSCRIBE
                </button>
              </div>
            </form>
            {subscribed && (
              <p className="subscribe-success">
                Terima kasih! Anda berhasil mendaftar ke newsletter kami.
              </p>
            )}
            
            <div className="footer-office-info">
              <h4>AKARA.CO Head Office</h4>
              <p>Jl. Jenderal Sudirman No. 128, Jakarta Pusat</p>
              <p>WhatsApp: +62 812-3456-7890</p>
              <p>Email: support@akara.co</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bottom-bar">
        <div className="container bottom-bar-content">
          <p>&copy; {new Date().getFullYear()} AKARA.CO Eyewear. All rights reserved.</p>
          <div className="payment-gateways">
            <span className="pg-badge">Midtrans</span>
            <span className="pg-badge">BCA VA</span>
            <span className="pg-badge">BNI VA</span>
            <span className="pg-badge">BRI VA</span>
            <span className="pg-badge">Mandiri VA</span>
            <span className="pg-badge">QRIS</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
