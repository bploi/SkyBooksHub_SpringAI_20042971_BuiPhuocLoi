import { useMemo, useState } from 'react';

const EMPTY_BOOK = {
  title: '',
  author: '',
  category: '',
  publisher: '',
  publishedYear: '',
  quantity: 0,
  description: '',
  imageUrl: '',
};

function BookForm({ initialValue, onSubmit, submitText, busy }) {
  const initialBook = useMemo(
    () => ({ ...EMPTY_BOOK, ...initialValue, quantity: initialValue?.quantity ?? 0 }),
    [initialValue],
  );
  const [form, setForm] = useState(initialBook);
  const [errors, setErrors] = useState({});

  function validate(current) {
    const nextErrors = {};
    if (!current.title?.trim()) nextErrors.title = 'Tên sách không được rỗng';
    if (!current.author?.trim()) nextErrors.author = 'Tác giả không được rỗng';
    if (Number(current.quantity) < 0) nextErrors.quantity = 'Số lượng không được âm';
    if (current.publishedYear) {
      const year = Number(current.publishedYear);
      const max = new Date().getFullYear() + 1;
      if (Number.isNaN(year) || year < 1000 || year > max) {
        nextErrors.publishedYear = `Năm xuất bản phải trong khoảng 1000 - ${max}`;
      }
    }
    return nextErrors;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: ['publishedYear', 'quantity'].includes(name) ? (value === '' ? '' : Number(value)) : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    await onSubmit({
      ...form,
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category?.trim() || null,
      publisher: form.publisher?.trim() || null,
      description: form.description?.trim() || null,
      imageUrl: form.imageUrl?.trim() || null,
      publishedYear: form.publishedYear === '' ? null : Number(form.publishedYear),
      quantity: Number(form.quantity) || 0,
    });
  }

  const styles = {
    label: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      fontSize: '0.9rem',
      fontWeight: '600',
      color: '#475569',
    },
    input: {
      padding: '12px 16px',
      borderRadius: '10px',
      border: '1px solid #e2e8f0',
      fontSize: '0.95rem',
      outline: 'none',
      transition: 'border-color 0.2s',
    }
  };

  return (
    <form className="book-form" onSubmit={handleSubmit} style={{ background: '#fff', padding: '30px', borderRadius: '16px', border: '1px solid #f1f5f9', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
        
        <label style={styles.label}>
          Tên sách *
          <input name="title" value={form.title} onChange={handleChange} style={styles.input} />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </label>

        <label style={styles.label}>
          Tác giả *
          <input name="author" value={form.author} onChange={handleChange} style={styles.input} />
          {errors.author && <span className="error-text">{errors.author}</span>}
        </label>

        <label style={styles.label}>
          Thể loại
          <input name="category" value={form.category || ''} onChange={handleChange} style={styles.input} />
        </label>

        <label style={styles.label}>
          Nhà xuất bản
          <input name="publisher" value={form.publisher || ''} onChange={handleChange} style={styles.input} />
        </label>

        <label style={styles.label}>
          Năm xuất bản
          <input type="number" name="publishedYear" value={form.publishedYear ?? ''} onChange={handleChange} style={styles.input} />
          {errors.publishedYear && <span className="error-text">{errors.publishedYear}</span>}
        </label>

        <label style={styles.label}>
          Số lượng
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} style={styles.input} />
          {errors.quantity && <span className="error-text">{errors.quantity}</span>}
        </label>

        <label style={{ ...styles.label, gridColumn: 'span 2' }}>
          Link ảnh (image_url)
          <input name="imageUrl" value={form.imageUrl || ''} onChange={handleChange} style={styles.input} />
        </label>

        <label style={{ ...styles.label, gridColumn: 'span 2' }}>
          Mô tả
          <textarea name="description" value={form.description || ''} onChange={handleChange} rows={4} style={{ ...styles.input, resize: 'vertical' }} />
        </label>
      </div>

      <button className="btn primary" type="submit" disabled={busy} style={{ marginTop: '30px', width: '100%', padding: '14px', fontSize: '1rem', fontWeight: '600' }}>
        {busy ? 'Đang xử lý...' : submitText}
      </button>
    </form>
  );
}

export default BookForm;
