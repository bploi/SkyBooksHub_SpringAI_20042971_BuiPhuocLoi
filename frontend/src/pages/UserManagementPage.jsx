import { useEffect, useState } from 'react';
import { getUsers, createUserAccount } from '../api/booksApi';

function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('ROLE_USER');

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await createUserAccount({ username, password, role });
      alert('Tạo tài khoản thành công!');
      setUsername('');
      setPassword('');
      setRole('ROLE_USER');
      loadUsers(); // Refresh list
    } catch (err) {
      alert(err.message || 'Tạo tài khoản thất bại');
    }
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section>
      <h2>Quản Lý Tài Khoản</h2>

      {/* Form thêm user */}
      <div className="card" style={{ padding: '20px', marginBottom: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h3>Thêm Tài Khoản Mới</h3>
        <form onSubmit={handleCreateUser}>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Username:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Vai trò:</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
            >
              <option value="ROLE_USER">User</option>
              <option value="ROLE_ADMIN">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn success" style={{ padding: '10px 20px' }}>
            Tạo tài khoản
          </button>
        </form>
      </div>

      {/* Danh sách user */}
      <h3>Danh Sách Tài Khoản</h3>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Vai trò</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default UserManagementPage;
