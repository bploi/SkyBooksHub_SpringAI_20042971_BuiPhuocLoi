import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, Navigate, useNavigate } from 'react-router-dom';
import BookCreatePage from './pages/BookCreatePage';
import BookDetailPage from './pages/BookDetailPage';
import BookEditPage from './pages/BookEditPage';
import BookListPage from './pages/BookListPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import UserManagementPage from './pages/UserManagementPage';
import { getCurrentUser, logout } from './api/booksApi';
import Chatbot from './components/Chatbot';

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(getCurrentUser());
  const [toast, setToast] = useState(location.state?.success || '');

  useEffect(() => {
    if (location.state?.success) {
      setToast(location.state.success);
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate('/login');
  };

  const isAdmin = user?.roles?.includes('ROLE_ADMIN');

  return (
    <div className="layout">
      {user && (
        <header className="top-bar">
          <Link to="/" className="brand">
            🌌 SkyBooks Hub
          </Link>
          <div className="user-info">
            <span className="username">Xin chào, {user.username} ({isAdmin ? 'Admin' : 'User'})</span>
            {isAdmin && (
              <Link to="/users" className="btn" style={{ marginRight: '10px', backgroundColor: '#17a2b8', color: 'white' }}>
                👥 Quản lý User
              </Link>
            )}
            {!isAdmin && (
              <Link to="/cart" className="btn" style={{ marginRight: '10px', backgroundColor: '#28a745', color: 'white' }}>
                🛒 Giỏ hàng
              </Link>
            )}
            <button onClick={handleLogout} className="btn-logout">Đăng xuất</button>
          </div>
        </header>
      )}

      <main className="container">
        {toast && <p className="success-text">{toast}</p>}
        <Routes>
          <Route path="/login" element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/" />} />
          <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/" />} />
          
          <Route path="/" element={user ? <BookListPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/books/new" element={user && isAdmin ? <BookCreatePage /> : <Navigate to="/" />} />
          <Route path="/books/:id" element={user ? <BookDetailPage user={user} /> : <Navigate to="/login" />} />
          <Route path="/books/:id/edit" element={user && isAdmin ? <BookEditPage /> : <Navigate to="/" />} />
          <Route path="/cart" element={user && !isAdmin ? <CartPage /> : <Navigate to="/" />} />
          <Route path="/users" element={user && isAdmin ? <UserManagementPage /> : <Navigate to="/" />} />
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Chatbot />
    </div>
  );
}

export default App;
