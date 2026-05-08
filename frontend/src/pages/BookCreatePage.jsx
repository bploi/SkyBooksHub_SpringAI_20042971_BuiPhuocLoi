import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createBook } from '../api/booksApi';
import BookForm from '../components/BookForm';

function BookCreatePage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleCreate(payload) {
    try {
      setBusy(true);
      setError('');
      await createBook(payload);
      navigate('/', { state: { success: 'Thêm sách thành công' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section>
      <div className="header-row">
        <h2>Thêm Sách Mới</h2>
        <Link className="btn" to="/">
          Quay lại
        </Link>
      </div>
      {error && <p className="error-text">{error}</p>}
      <BookForm submitText="Thêm sách" onSubmit={handleCreate} busy={busy} />
    </section>
  );
}

export default BookCreatePage;
