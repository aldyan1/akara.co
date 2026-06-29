import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrency } from '../../utils/formatCurrency';
import './Checkout.css';
import { orderService } from '../../services/orderService';

const Checkout = () => {
  const { cartItems, cartSubtotal, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    recipient_name: user?.full_name || '',
    recipient_phone: user?.phone || '',
    province: '',
    city: '',
    address: '',
    postal_code: ''
  });

  const [selectedMethod, setSelectedMethod] = useState('qris');
  const [showSnapModal, setShowSnapModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Silakan login terlebih dahulu untuk checkout.");
      navigate('/login');
      return;
    }
    if (cartItems.length === 0) {
      alert("Keranjang belanja Anda kosong.");
      return;
    }
    
    if (selectedMethod === 'cod') {
      setPaymentProcessing(true);
      try {
        const payload = {
          items: cartItems.map(item => ({
            product_id: item.product.id,
            quantity: item.quantity
          })),
          subtotal: cartSubtotal,
          shipping_cost: 0,
          total_amount: cartTotal,
          payment_method: 'COD',
          recipient_name: formData.recipient_name,
          recipient_phone: formData.recipient_phone,
          province: formData.province,
          city: formData.city,
          address: formData.address,
          postal_code: formData.postal_code
        };

        await orderService.create(payload);
        clearCart();
        navigate('/orders?success=true');
      } catch (error) {
        alert("Gagal memproses pesanan COD: " + error.message);
      } finally {
        setPaymentProcessing(false);
      }
    } else {
      // Open Midtrans Snap Simulator Modal
      setShowSnapModal(true);
    }
  };

  const handleSimulatePayment = async (status) => {
    setPaymentProcessing(true);
    try {
      if (status === 'success') {
        // Construct backend payload
        const payload = {
          items: cartItems.map(item => ({
            product_id: item.product.id,
            quantity: item.quantity
          })),
          subtotal: cartSubtotal,
          shipping_cost: 0,
          total_amount: cartTotal,
          payment_method: selectedMethod.toUpperCase(),
          recipient_name: formData.recipient_name,
          recipient_phone: formData.recipient_phone,
          province: formData.province,
          city: formData.city,
          address: formData.address,
          postal_code: formData.postal_code
        };

        // Create order on backend database
        await orderService.create(payload);

        // Backup to localStorage as a fallback
        const orderId = 'ORD-' + Math.floor(Math.random() * 900000 + 100000);
        const newOrder = {
          id: orderId,
          date: new Date().toLocaleDateString('id-ID'),
          items: cartItems,
          total: cartTotal,
          status: 'Dibayar',
          recipient: formData,
          payment_method: selectedMethod.toUpperCase()
        };
        const existingOrders = JSON.parse(localStorage.getItem(`akara_orders_${user.id}`)) || [];
        localStorage.setItem(`akara_orders_${user.id}`, JSON.stringify([newOrder, ...existingOrders]));

        setPaymentProcessing(false);
        setShowSnapModal(false);
        clearCart();
        navigate('/orders?success=true');
      } else {
        setPaymentProcessing(false);
        setShowSnapModal(false);
        alert("Simulasi pembayaran gagal atau dibatalkan.");
      }
    } catch (error) {
      setPaymentProcessing(false);
      setShowSnapModal(false);
      alert("Gagal memproses pesanan: " + error.message);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page-container container text-center pt-80 pb-80">
        <h2>Tidak Ada Produk Untuk Di-checkout</h2>
        <p className="mt-20 mb-30 text-muted">Silakan tambahkan produk ke keranjang belanja terlebih dahulu.</p>
        <Link to="/pria" className="btn-primary">Belanja Sekarang</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page-container container">
      {/* Title */}
      <h1 className="checkout-page-title">CHECKOUT</h1>

      <form onSubmit={handleFormSubmit} className="checkout-layout-grid">
        {/* Left Side: Shipping Info & Payment */}
        <div className="checkout-form-column">
          {/* Shipping Form */}
          <div className="checkout-section-box">
            <h3><Truck size={20} /> ALAMAT PENGIRIMAN</h3>
            <hr className="divider" />
            
            <div className="form-fields-grid">
              <div className="form-group span-half">
                <label>Nama Penerima *</label>
                <input 
                  type="text" 
                  name="recipient_name"
                  value={formData.recipient_name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group span-half">
                <label>Nomor HP *</label>
                <input 
                  type="tel" 
                  name="recipient_phone"
                  value={formData.recipient_phone}
                  onChange={handleInputChange}
                  required 
                />
              </div>
              <div className="form-group span-half">
                <label>Provinsi *</label>
                <input 
                  type="text" 
                  name="province"
                  value={formData.province}
                  onChange={handleInputChange}
                  placeholder="Contoh: DKI Jakarta"
                  required 
                />
              </div>
              <div className="form-group span-half">
                <label>Kota/Kabupaten *</label>
                <input 
                  type="text" 
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Contoh: Jakarta Pusat"
                  required 
                />
              </div>
              <div className="form-group span-full">
                <label>Alamat Lengkap *</label>
                <textarea 
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows="3" 
                  placeholder="Nama jalan, gedung, RT/RW, nomor rumah"
                  required
                ></textarea>
              </div>
              <div className="form-group span-half">
                <label>Kode Pos *</label>
                <input 
                  type="text" 
                  name="postal_code"
                  value={formData.postal_code}
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="checkout-section-box">
            <h3><CreditCard size={20} /> METODE PEMBAYARAN</h3>
            <hr className="divider" />
            
            <div className="payment-options-list">
              <label className={`payment-option-card ${selectedMethod === 'qris' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="payment_method" 
                  checked={selectedMethod === 'qris'}
                  onChange={() => setSelectedMethod('qris')} 
                />
                <div className="method-info">
                  <span className="method-name">QRIS</span>
                  <span className="method-desc">Bayar instan menggunakan GoPay, OVO, ShopeePay, dll.</span>
                </div>
              </label>

              <label className={`payment-option-card ${selectedMethod === 'bca' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="payment_method" 
                  checked={selectedMethod === 'bca'}
                  onChange={() => setSelectedMethod('bca')} 
                />
                <div className="method-info">
                  <span className="method-name">BCA Virtual Account</span>
                  <span className="method-desc">Transfer menggunakan virtual account BCA (proses otomatis).</span>
                </div>
              </label>

              <label className={`payment-option-card ${selectedMethod === 'bni' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="payment_method" 
                  checked={selectedMethod === 'bni'}
                  onChange={() => setSelectedMethod('bni')} 
                />
                <div className="method-info">
                  <span className="method-name">BNI Virtual Account</span>
                  <span className="method-desc">Transfer menggunakan virtual account BNI.</span>
                </div>
              </label>

              <label className={`payment-option-card ${selectedMethod === 'mandiri' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="payment_method" 
                  checked={selectedMethod === 'mandiri'}
                  onChange={() => setSelectedMethod('mandiri')} 
                />
                <div className="method-info">
                  <span className="method-name">Mandiri Bill Payment</span>
                  <span className="method-desc">Transfer menggunakan virtual account Bank Mandiri.</span>
                </div>
              </label>

              <label className={`payment-option-card ${selectedMethod === 'cod' ? 'active' : ''}`}>
                <input 
                  type="radio" 
                  name="payment_method" 
                  checked={selectedMethod === 'cod'}
                  onChange={() => setSelectedMethod('cod')} 
                />
                <div className="method-info">
                  <span className="method-name">COD (Bayar di Tempat)</span>
                  <span className="method-desc">Bayar tunai saat kurir mengantarkan kacamata Anda.</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary Card */}
        <div className="checkout-summary-column">
          <div className="checkout-section-box summary-sticky-card">
            <h3>RINGKASAN PESANAN</h3>
            <hr className="divider" />

            {/* List items */}
            <div className="checkout-products-list">
              {cartItems.map((item) => {
                const itemPrice = item.product.promo_price || item.product.price;
                return (
                  <div key={item.product.id} className="checkout-product-item">
                    <img src={item.product.thumbnail} alt={item.product.name} />
                    <div className="item-details">
                      <h4>{item.product.name}</h4>
                      <p>Warna: {item.product.color}</p>
                      <p className="item-qty-price">{item.quantity} x {formatCurrency(itemPrice)}</p>
                    </div>
                    <span className="item-total-price">
                      {formatCurrency(itemPrice * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <hr className="divider" />

            <div className="summary-price-breakdown">
              <div className="breakdown-row">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="breakdown-row">
                <span>Biaya Pengiriman</span>
                <span className="free-shipping-text">Gratis</span>
              </div>
              <hr className="divider" />
              <div className="breakdown-row total-row-heavy">
                <span>Total Pembayaran</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <button type="submit" className="btn-accent w-100 mt-20" disabled={paymentProcessing}>
              {paymentProcessing ? 'MEMPROSES...' : selectedMethod === 'cod' ? 'BUAT PESANAN (COD)' : 'BAYAR SEKARANG'}
            </button>
          </div>
        </div>
      </form>

      {/* Midtrans Snap Modal Simulator */}
      {showSnapModal && (
        <div className="snap-modal-backdrop">
          <div className="snap-modal-box">
            <div className="snap-modal-header">
              <div className="snap-header-brand">
                <span className="midtrans-shield">🛡️</span>
                <h3>Secure Checkout by Midtrans</h3>
              </div>
              <button 
                type="button" 
                className="close-snap-btn"
                onClick={() => setShowSnapModal(false)}
              >
                <X size={18} />
              </button>
            </div>

            {paymentProcessing ? (
              <div className="snap-processing-state">
                <div className="spinner-loader"></div>
                <p>Memproses Pembayaran Anda...</p>
                <p className="subtext">Mohon jangan menutup halaman ini.</p>
              </div>
            ) : (
              <div className="snap-payment-content">
                <div className="snap-order-details">
                  <div>
                    <span className="snap-label">Total Tagihan</span>
                    <span className="snap-value-total">{formatCurrency(cartTotal)}</span>
                  </div>
                  <div>
                    <span className="snap-label">Metode Pembayaran</span>
                    <span className="snap-value-badge">{selectedMethod.toUpperCase()}</span>
                  </div>
                </div>

                <div className="snap-payment-instructions">
                  <h4>Instruksi Pembayaran</h4>
                  <p>Anda sedang melakukan simulasi pembayaran online melalui Midtrans Snap sandbox integration.</p>
                  <p className="mt-10 text-muted text-sm">Untuk menyelesaikan pesanan ini, klik tombol di bawah untuk menyimulasikan transaksi berhasil atau gagal.</p>
                </div>

                <div className="snap-modal-actions">
                  <button 
                    type="button" 
                    className="btn-snap-success"
                    onClick={() => handleSimulatePayment('success')}
                  >
                    Simulasikan Sukses (Bayar)
                  </button>
                  <button 
                    type="button" 
                    className="btn-snap-fail"
                    onClick={() => handleSimulatePayment('fail')}
                  >
                    Simulasikan Gagal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
