import { Link } from 'react-router-dom';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=300&q=60';

function BookTable({ books, onDelete, isBookkeeper }) {
  if (books.length === 0) {
    return <p>Không có dữ liệu sách.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Ảnh</th>
            <th>Tên sách</th>
            <th>Tác giả</th>
            <th>Thể loại</th>
            <th>Nhà xuất bản</th>
            <th>Năm XB</th>
            <th>Số lượng</th>
            <th>Giá</th>
            <th>Vị trí</th>
            <th>Trạng thái</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>
                <img
                  className="thumb"
                  src={book.imageUrl || DEFAULT_IMAGE}
                  alt={book.title}
                  onError={(event) => {
                    event.currentTarget.src = DEFAULT_IMAGE;
                  }}
                />
              </td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category || '-'}</td>
              <td>{book.publisher || '-'}</td>
              <td>{book.publishedYear || '-'}</td>
              <td>{book.quantity}</td>
              <td>{book.price ? `${book.price.toLocaleString()} đ` : '-'}</td>
              <td>{book.location || '-'}</td>
              <td>{book.status || '-'}</td>
              <td className="action-cell">
                <Link className="btn" to={`/books/${book.id}`}>
                  Chi tiết
                </Link>
                {isBookkeeper && (
                  <>
                    <Link className="btn" to={`/books/${book.id}/edit`}>
                      Sửa
                    </Link>
                    <button className="btn danger" type="button" onClick={() => onDelete(book.id)}>
                      Xóa
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BookTable;
