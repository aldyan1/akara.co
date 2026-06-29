import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px', minHeight: '50vh' }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '4rem', color: '#1A1A1A' }}>404</h1>
      <h2 style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.5rem', fontWeight: '600', margin: '15px 0' }}>
        HALAMAN TIDAK DITEMUKAN
      </h2>
      <p style={{ color: '#757575', marginBottom: '30px', maxWidth: '400px', marginInline: 'auto' }}>
        Maaf, halaman yang Anda tuju tidak tersedia atau telah dipindahkan.
      </p>
      <Link to="/" className="btn-primary" style={{ display: 'inline-flex' }}>
        Kembali ke Beranda
      </Link>
    </div>
  );
};

export default NotFound;
