import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBookById, updateBook } from '../api/booksApi';
import BookForm from '../components/BookForm';

function BookEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDetail() {
      try {
        setLoading(true);
        const data = await getBookById(id);
        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDetail();
  }, [id]);

  async function handleUpdate(payload) {
    try {
      setBusy(true);
      setError('');
      await updateBook(id, payload);
      navigate('/', { state: { success: 'Cập nhật sách thành công' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (!book) return <p className="error-text">Không tìm thấy sách.</p>;

  return (
    <section>
      <div className="header-row">
        <h2>Cập Nhật Sách</h2>
        <Link className="btn" to="/">
          Quay lại
        </Link>
      </div>
      {error && <p className="error-text">{error}</p>}
      <BookForm initialValue={book} submitText="Lưu thay đổi" onSubmit={handleUpdate} busy={busy} />
    </section>
  );
}

export default BookEditPage;
