import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import '../login/Login.css'; // Reuse Login layouts for forms

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Konfirmasi sandi tidak cocok.');
      return;
    }

    setLoading(true);

    try {
      await register({
        full_name: fullName,
        email: email,
        phone: phone,
        password: password
      });
      navigate('/');
    } catch (err) {
      setError('Registrasi gagal. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container container">
      <div className="login-box-wrapper" style={{ maxWidth: '500px' }}>
        <h2 className="login-title">DAFTAR AKUN BARU</h2>
        <p className="login-subtitle">Lengkapi formulir di bawah untuk membuat akun Akara Anda.</p>
        
        {error && <div className="login-error-msg">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group-login">
            <label>Nama Lengkap *</label>
            <input 
              type="text" 
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required 
            />
          </div>
          <div className="form-group-login">
            <label>Email *</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="form-group-login">
            <label>Nomor HP *</label>
            <input 
              type="tel" 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required 
            />
          </div>
          <div className="form-group-login">
            <label>Kata Sandi *</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>
          <div className="form-group-login">
            <label>Konfirmasi Kata Sandi *</label>
            <input 
              type="password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-accent w-100 mt-10"
            disabled={loading}
          >
            {loading ? 'MENDAFTAR...' : 'DAFTAR SEKARANG'}
          </button>
        </form>

        <p className="login-register-link-row">
          Sudah memiliki akun? <Link to="/login">Masuk di sini</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
