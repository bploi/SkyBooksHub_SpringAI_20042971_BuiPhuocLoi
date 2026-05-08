import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/booksApi';

const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp');
      return;
    }
    try {
      await register(username, password);
      setSuccess('Đăng ký thành công! Đang chuyển hướng sang trang đăng nhập...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Đăng ký thất bại');
    }
  };

  return (
    <div className="login-container" style={{ display: 'flex', alignItems: 'center', minHeight: '80vh', gap: '60px' }}>
      <div className="intro-section" style={{ flex: '1' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: '800', marginBottom: '24px', background: 'linear-gradient(to right, #4f46e5, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: '1.2' }}>
          Tham gia cộng đồng SkyBooks Hub
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#64748b', lineHeight: '1.6', maxWidth: '500px' }}>
          Tạo tài khoản để bắt đầu hành trình khám phá kho sách khổng lồ và tận hưởng các tính năng tuyệt vời của chúng tôi.
        </p>
      </div>
      <div className="login-form-section" style={{ width: '450px' }}>
        <form onSubmit={handleSubmit} className="card" style={{ background: '#fff', borderRadius: '24px', padding: '40px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', border: '1px solid #f1f5f9' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '32px', fontWeight: '700', color: '#0f172a' }}>Đăng ký</h2>
          {error && <p className="error-text" style={{ marginBottom: '20px' }}>{error}</p>}
          {success && <p className="success-text" style={{ marginBottom: '20px' }}>{success}</p>}
          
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
          
          <div className="form-group" style={{ marginBottom: '20px' }}>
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
          
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#475569' }}>Xác nhận mật khẩu</label>
            <input
              type="password"
              className="form-control"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0' }}
            />
          </div>
          
          <button type="submit" className="btn primary w-100" style={{ padding: '14px', fontSize: '1rem', fontWeight: '600' }}>
            Đăng ký
          </button>
          
          <div style={{ marginTop: '24px', textAlign: 'center' }}>
            <p style={{ color: '#64748b' }}>
              Đã có tài khoản? <Link to="/login" style={{ color: '#4f46e5', fontWeight: '600', textDecoration: 'none' }}>Đăng nhập ngay</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
