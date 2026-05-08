import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createOrder } from '../api/booksApi';

function CartPage() {
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [showQr, setShowQr] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);
  }, []);

  const handleQuantityChange = (bookId, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cart.map(item => 
      item.bookId === bookId ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleRemove = (bookId) => {
    const updatedCart = cart.filter(item => item.bookId !== bookId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      alert('Giỏ hàng trống!');
      return;
    }
    try {
      const items = cart.map(item => ({ bookId: item.bookId, quantity: item.quantity }));
      const result = await createOrder(items);
      
      localStorage.removeItem('cart');
      setOrderId(result.orderId);
      
      if (paymentMethod === 'momo') {
        setShowQr(true);
      } else {
        alert('Đặt hàng thành công! (Thanh toán COD)');
        navigate('/');
      }
    } catch (err) {
      alert(err.message || 'Thanh toán thất bại');
    }
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section>
      <div className="header-row">
        <h2>Giỏ Hàng Của Bạn</h2>
        <Link className="btn" to="/">
          Tiếp tục mua sắm
        </Link>
      </div>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
          <p style={{ fontSize: '1.2rem', color: '#64748b', marginBottom: '20px' }}>Giỏ hàng của bạn đang trống.</p>
          <Link className="btn primary" to="/">
            Khám phá sách ngay
          </Link>
        </div>
      ) : (
        <div className="cart-page-layout" style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
          {/* Danh sách sản phẩm */}
          <div className="cart-items-list" style={{ flex: '2', background: 'var(--card-bg)', borderRadius: '16px', padding: '24px', border: '1px solid var(--glass-border)' }}>
            {cart.map(item => (
              <div key={item.bookId} className="cart-item-row" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '16px 0', borderBottom: '1px solid #f1f5f9' }}>
                <img 
                  src={item.imageUrl || 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500'} 
                  alt={item.title} 
                  style={{ width: '60px', height: '80px', objectFit: 'cover', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }} 
                />
                <div style={{ flex: '1' }}>
                  <h4 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>{item.title}</h4>
                  <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>Đơn giá: {item.price.toLocaleString()} đ</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button 
                    className="btn" 
                    style={{ padding: '5px 10px', minWidth: '30px' }} 
                    onClick={() => handleQuantityChange(item.bookId, item.quantity - 1)}
                  >-</button>
                  <span style={{ fontWeight: '600', minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                  <button 
                    className="btn" 
                    style={{ padding: '5px 10px', minWidth: '30px' }} 
                    onClick={() => handleQuantityChange(item.bookId, item.quantity + 1)}
                  >+</button>
                </div>
                <div style={{ minWidth: '100px', textAlign: 'right', fontWeight: '600', color: 'var(--primary-color)' }}>
                  {(item.price * item.quantity).toLocaleString()} đ
                </div>
                <button 
                  className="btn danger" 
                  style={{ padding: '5px 10px' }} 
                  onClick={() => handleRemove(item.bookId)}
                >
                  Xóa
                </button>
              </div>
            ))}
          </div>

          {/* Tổng kết & Thanh toán */}
          <div className="cart-summary-box" style={{ flex: '1', background: 'var(--card-bg)', borderRadius: '16px', padding: '24px', border: '1px solid var(--glass-border)', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '20px', color: '#0f172a' }}>Tóm tắt đơn hàng</h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: '#64748b' }}>Tạm tính:</span>
              <span style={{ fontWeight: '500' }}>{totalAmount.toLocaleString()} đ</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span style={{ color: '#64748b' }}>Phí vận chuyển:</span>
              <span style={{ color: '#10b981', fontWeight: '500' }}>Miễn phí</span>
            </div>
            
            <hr style={{ border: 0, borderTop: '1px solid #f1f5f9', marginBottom: '20px' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <span style={{ fontWeight: '600', fontSize: '1.1rem' }}>Tổng tiền:</span>
              <span style={{ fontWeight: '700', fontSize: '1.2rem', color: 'var(--primary-color)' }}>{totalAmount.toLocaleString()} đ</span>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '10px', fontWeight: '600', color: '#475569' }}>Phương thức thanh toán:</label>
              <select 
                value={paymentMethod} 
                onChange={(e) => setPaymentMethod(e.target.value)} 
                className="form-control" 
                style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid #e2e8f0' }}
              >
                <option value="momo">Ví Điện Tử MoMo (Quét mã QR)</option>
                <option value="cod">Thanh toán khi nhận hàng (COD)</option>
              </select>
            </div>

            <button 
              className="btn primary w-100" 
              onClick={handleCheckout} 
              style={{ padding: '14px', fontSize: '1rem', fontWeight: '600' }}
            >
              {paymentMethod === 'momo' ? 'Thanh toán MoMo' : 'Đặt hàng ngay (COD)'}
            </button>
          </div>
        </div>
      )}

      {/* Modal QR Code */}
      {showQr && (
        <div className="modal-overlay" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="modal-content" style={{ backgroundColor: 'white', padding: '32px', borderRadius: '20px', textAlign: 'center', maxWidth: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' }}>
            <h3 style={{ color: '#a50064', marginBottom: '8px' }}>Quét mã MoMo để thanh toán</h3>
            <p style={{ color: '#64748b', marginBottom: '20px' }}>Đơn hàng: #{orderId}</p>
            
            <div style={{ margin: '0 auto 20px auto', padding: '12px', border: '1px solid #f1f5f9', borderRadius: '16px', width: '220px', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
              <img 
                src={`https://api.vietqr.io/image/970422-123456789-compact.jpg?amount=${totalAmount}&addInfo=Thanh%20toan%20don%20hang%20${orderId}`} 
                alt="MoMo QR Code" 
                style={{ width: '190px', height: '190px' }}
              />
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', padding: '12px', background: '#f8fafc', borderRadius: '10px' }}>
              <span style={{ color: '#64748b' }}>Tổng tiền:</span>
              <span style={{ fontWeight: '700', color: '#0f172a' }}>{totalAmount.toLocaleString()} đ</span>
            </div>
            
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '20px' }}>Sử dụng ứng dụng MoMo trên điện thoại để quét mã này. Đây là môi trường thử nghiệm.</p>
            
            <button className="btn success w-100" onClick={() => { setShowQr(false); navigate('/'); }} style={{ padding: '12px', fontSize: '1rem', fontWeight: '600', marginBottom: '10px' }}>
              Tôi đã quét mã và thanh toán
            </button>
            <button className="btn w-100" onClick={() => setShowQr(false)} style={{ padding: '10px', background: '#f1f5f9', color: '#475569', border: 'none' }}>
              Đóng
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default CartPage;
