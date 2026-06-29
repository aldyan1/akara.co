import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const loggedUser = await login(email, password);
      if (loggedUser.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      setError('Email atau password salah.');
    } finally {
      setLoading(false);
    }
  };

  const handleFillDemo = (type) => {
    if (type === 'admin') {
      setEmail('admin123@gmail.com');
      setPassword('admin123');
    } else if (type === 'customer') {
      setEmail('customer@akara.co');
      setPassword('user123');
    }
  };

  return (
    <div className="login-page-container container">
      <div className="login-box-wrapper">
        <h2 className="login-title">MASUK KE AKUN</h2>
        <p className="login-subtitle">Masukkan email dan kata sandi Anda untuk melanjutkan.</p>
        
        {error && <div className="login-error-msg">{error}</div>}

        <form onSubmit={handleSubmit} className="login-form">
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
            <label>Kata Sandi *</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-accent w-100 mt-10"
            disabled={loading}
          >
            {loading ? 'MEMPROSES...' : 'MASUK'}
          </button>
        </form>

        <p className="login-register-link-row">
          Belum memiliki akun? <Link to="/register">Daftar di sini</Link>
        </p>

        {/* Demo Fast Logins for Easy Verification */}
        <div className="demo-accounts-box">
          <p className="demo-title">Akun Uji Coba (Demo):</p>
          <div className="demo-buttons-row">
            <button 
              type="button" 
              onClick={() => handleFillDemo('customer')}
              className="demo-btn"
            >
              Demo Pelanggan
            </button>
            <button 
              type="button" 
              onClick={() => handleFillDemo('admin')}
              className="demo-btn"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
