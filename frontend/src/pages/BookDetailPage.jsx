import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getBookById, createOrder } from '../api/booksApi';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=60';

function BookDetailPage({ user }) {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isAdmin = user?.roles?.includes('ROLE_ADMIN');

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

  const handleBuy = async () => {
    try {
      const result = await createOrder([{ bookId: id, quantity: 1 }]);
      alert('Tạo đơn hàng thành công! Đang chuyển hướng đến trang thanh toán MoMo...');
      window.location.href = result.payUrl;
    } catch (err) {
      alert(err.message || 'Mua sách thất bại');
    }
  };

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.bookId === id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ bookId: id, title: book.title, price: book.price, quantity: 1, imageUrl: book.imageUrl });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Đã thêm vào giỏ hàng!');
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <section>
      <div className="header-row">
        <h2>Chi Tiết Sách</h2>
        <div className="button-group">
          <Link className="btn" to="/">
            Quay lại
          </Link>
          {isAdmin && (
            <Link className="btn primary" to={`/books/${id}/edit`}>
              Chỉnh sửa
            </Link>
          )}
          {!isAdmin && (
            <>
              <button className="btn success" onClick={handleBuy}>
                Mua sách
              </button>
              <button className="btn primary" onClick={handleAddToCart} style={{ marginLeft: '10px' }}>
                Thêm vào giỏ
              </button>
            </>
          )}
        </div>
      </div>

      {book && (
        <article className="book-detail">
          <img
            src={book.imageUrl || DEFAULT_IMAGE}
            alt={book.title}
            onError={(event) => {
              event.currentTarget.src = DEFAULT_IMAGE;
            }}
          />
          <div>
            <p>
              <strong>ID:</strong> {book.id}
            </p>
            <p>
              <strong>Tên sách:</strong> {book.title}
            </p>
            <p>
              <strong>Tác giả:</strong> {book.author}
            </p>
            <p>
              <strong>Thể loại:</strong> {book.category || '-'}
            </p>
            <p>
              <strong>Nhà xuất bản:</strong> {book.publisher || '-'}
            </p>
            <p>
              <strong>Năm xuất bản:</strong> {book.publishedYear || '-'}
            </p>
            <p>
              <strong>Số lượng:</strong> {book.quantity}
            </p>
            <p>
              <strong>Giá:</strong> {book.price ? `${book.price.toLocaleString()} đ` : '-'}
            </p>
            <p>
              <strong>Vị trí:</strong> {book.location || '-'}
            </p>
            <p>
              <strong>Trạng thái:</strong> {book.status || '-'}
            </p>
            <p>
              <strong>Mô tả:</strong> {book.description || '-'}
            </p>
          </div>
        </article>
      )}
    </section>
  );
}

export default BookDetailPage;
