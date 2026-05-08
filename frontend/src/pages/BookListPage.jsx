import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import BookTable from '../components/BookTable';
import { deleteBook, getBooks, searchBooks } from '../api/booksApi';

function BookListPage({ user }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isAdmin = user?.roles?.includes('ROLE_ADMIN');

  async function loadBooks() {
    try {
      setLoading(true);
      setError('');
      const data = await getBooks();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  async function handleSearch(event) {
    event.preventDefault();
    try {
      setError('');
      if (!keyword.trim()) {
        await loadBooks();
        return;
      }
      const data = await searchBooks(keyword);
      setBooks(data);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm('Bạn có chắc muốn xóa sách này?');
    if (!confirmed) return;

    try {
      await deleteBook(id);
      setMessage('Xóa sách thành công');
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  const displayedBooks = books
    .filter(b => !selectedCategory || b.category === selectedCategory)
    .filter(b => !selectedStatus || b.status === selectedStatus)
    .sort((a, b) => a.id - b.id);

  return (
    <section>
      <div className="header-row">
        <h1>Quản Lý Sách</h1>
        {isAdmin && (
          <Link className="btn primary" to="/books/new">
            + Thêm sách
          </Link>
        )}
      </div>

      <div className="filter-row" style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <form className="search-bar" onSubmit={handleSearch} style={{ flex: 2, marginBottom: 0 }}>
          <input
            placeholder="Tìm theo tên sách, tác giả hoặc thể loại..."
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
          />
          <button type="submit" className="btn primary">
            Tìm kiếm
          </button>
        </form>

        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="form-control"
          style={{ flex: 1, minWidth: '150px' }}
        >
          <option value="">Tất cả thể loại</option>
          <option value="Công nghệ thông tin">Công nghệ thông tin</option>
          <option value="Toán học">Toán học</option>
          <option value="Kinh tế">Kinh tế</option>
          <option value="Xã hội">Xã hội</option>
          <option value="Văn học">Văn học</option>
          <option value="Kỹ năng sống">Kỹ năng sống</option>
          <option value="Tiểu thuyết">Tiểu thuyết</option>
        </select>

        <select 
          value={selectedStatus} 
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="form-control"
          style={{ flex: 1, minWidth: '150px' }}
        >
          <option value="">Tất cả trạng thái</option>
          <option value="Còn sách">Còn sách</option>
          <option value="Hết sách">Hết sách</option>
        </select>
      </div>

      {message && <p className="success-text">{message}</p>}
      {error && <p className="error-text">{error}</p>}

      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <BookTable books={displayedBooks} onDelete={handleDelete} isBookkeeper={isAdmin} />
      )}
    </section>
  );
}

export default BookListPage;
