import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/booksApi';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(username, password);
      onLogin(user);
      navigate('/');
    } catch (err) {
      setError('Tên đăng nhập hoặc mật khẩu không đúng');
    }
  };

  return (
    <div className="login-container" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh', gap: '60px' }}>
      <div className="intro-section" style={{ flex: '1' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '24px', background: 'linear-gradient(to right, #4f46e5, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: '1.2' }}>
          Khám phá thế giới tri thức cùng SkyBooks Hub
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: '1.6', maxWidth: '500px' }}>
          Chào mừng bạn đến với không gian đọc sách hiện đại. Đăng nhập để truy cập hàng ngàn cuốn sách hấp dẫn và quản lý thư viện của riêng bạn.
        </p>
      </div>
      <div className="login-form-section" style={{ width: '450px' }}>
        <form onSubmit={handleSubmit} className="card" style={{ background: '#fff', borderRadius: '24px', padding: '40px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', border: '1px solid #f1f5f9' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '32px', fontWeight: '700', color: '#0f172a' }}>Đăng nhập</h2>
          {error && <p className="error-text" style={{ marginBottom: '20px' }}>{error}</p>}
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#475569' }}>Tên đăng nhập</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#475569' }}>Mật khẩu</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}
            />
          </div>
          
          <button type="submit" className="btn primary w-100" style={{ padding: '14px', fontSize: '1rem', fontWeight: '600' }}>
            Đăng nhập
          </button>
          
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <p style={{ color: '#64748b' }}>
              Chưa có tài khoản? <Link to="/register" style={{ color: '#4f46e5', fontWeight: '600', textDecoration: 'none' }}>Đăng ký ngay</Link>
            </p>
          </div>
          

        </form>
      </div>
    </div>
  );
};

export default LoginPage;
