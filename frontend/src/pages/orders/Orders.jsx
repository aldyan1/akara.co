import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Package, Heart, LogOut, FileText, ExternalLink } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrency } from '../../utils/formatCurrency';
import '../profile/Profile.css'; // Reuse Profile Layout styles
import './Orders.css';
import { orderService } from '../../services/orderService';

const Orders = () => {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const checkoutSuccess = queryParams.get('success') === 'true';

  const mapBackendOrders = (dbOrders) => {
    return dbOrders.map(o => ({
      db_id: o.id,
      id: o.order_number,
      date: new Date(o.createdAt || o.created_at).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }),
      items: (o.OrderItems || []).map(item => ({
        product: {
          id: item.product_id,
          name: item.product_name,
          thumbnail: item.Product?.thumbnail || 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
          color: item.Product?.color || 'Black',
          price: Number(item.product_price)
        },
        quantity: item.quantity
      })),
      total: Number(o.total_amount),
      status: o.status,
      payment_status: o.payment_status,
      return_status: o.return_status,
      cancel_status: o.cancel_status,
      cancel_reason: o.cancel_reason,
      refund_reason: o.refund_reason,
      tracking_number: o.tracking_number,
      payment_method: o.payment_method,
      recipient: {
        recipient_name: o.recipient_name,
        recipient_phone: o.recipient_phone,
        address: o.address,
        city: o.city,
        province: o.province,
        postal_code: o.postal_code
      }
    }));
  };

  useEffect(() => {
    const fetchOrders = async () => {
      if (user) {
        try {
          const dbOrders = await orderService.getMyOrders();
          const mapped = mapBackendOrders(dbOrders);
          setOrders(mapped);
        } catch (error) {
          console.warn('API error loading personal orders, using fallback:', error.message);
          const storedOrders = JSON.parse(localStorage.getItem(`akara_orders_${user.id}`)) || [];
          if (storedOrders.length === 0 && !checkoutSuccess) {
            const mockOrder = {
              db_id: 999,
              id: 'ORD-758291',
              date: '18/06/2026',
              items: [
                {
                  product: {
                    id: 1,
                    name: 'Akara Classic Black',
                    thumbnail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
                    color: 'Black',
                    price: 399000,
                    promo_price: 299000
                  },
                  quantity: 1
                }
              ],
              total: 299000,
              status: 'Selesai',
              payment_method: 'QRIS',
              recipient: {
                recipient_name: user.full_name,
                recipient_phone: user.phone,
                address: 'Jl. Melati No. 45, Kebayoran Baru',
                city: 'Jakarta Selatan',
                province: 'DKI Jakarta',
                postal_code: '12110'
              }
            };
            localStorage.setItem(`akara_orders_${user.id}`, JSON.stringify([mockOrder]));
            setOrders([mockOrder]);
          } else {
            setOrders(storedOrders);
          }
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user, checkoutSuccess]);

  const handleLogout = () => {
    logout();
  };

  const handleCancelOrder = async (orderId) => {
    const reason = window.prompt('Masukkan alasan pembatalan pesanan Anda:');
    if (reason === null) return; // User cancelled prompt
    
    try {
      await orderService.cancel(orderId, { cancel_reason: reason });
      alert('Pengajuan pembatalan berhasil dikirim. Menunggu verifikasi admin.');
      const dbOrders = await orderService.getMyOrders();
      setOrders(mapBackendOrders(dbOrders));
    } catch (error) {
      alert('Gagal membatalkan pesanan: ' + error.message);
    }
  };

  const handleRefundOrder = async (orderId) => {
    const reason = window.prompt('Masukkan alasan pengembalian (retur/refund) barang Anda:');
    if (reason === null) return; // User cancelled prompt

    try {
      await orderService.refund(orderId, { refund_reason: reason });
      alert('Pengajuan retur/refund berhasil dikirim. Menunggu verifikasi admin.');
      const dbOrders = await orderService.getMyOrders();
      setOrders(mapBackendOrders(dbOrders));
    } catch (error) {
      alert('Gagal mengajukan retur/refund: ' + error.message);
    }
  };


  const getOrderStatusClass = (status) => {
    switch (status) {
      case 'Menunggu': return 'status-pending';
      case 'Diproses': return 'status-processing';
      case 'Dikirim': return 'status-shipping';
      case 'Diterima': return 'status-completed';
      case 'Selesai': return 'status-completed';
      case 'Dibatalkan': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  const getPaymentStatusClass = (status) => {
    switch (status) {
      case 'Menunggu Pembayaran': return 'status-pending';
      case 'Sudah Dibayar': return 'status-paid';
      case 'Refund Diproses': return 'status-refund-requested';
      case 'Refund Selesai': return 'status-refund-approved';
      default: return 'status-pending';
    }
  };

  const getReturnStatusClass = (status) => {
    switch (status) {
      case 'Mengajukan Retur': return 'status-refund-requested';
      case 'Retur Disetujui': return 'status-refund-approved';
      case 'Barang Dikembalikan': return 'status-completed';
      default: return '';
    }
  };

  if (!user) {
    return (
      <div className="container profile-unauthorized text-center pt-80 pb-80">
        <h2>Akses Ditolak</h2>
        <p className="mt-10 mb-30 text-muted">Silakan masuk ke akun Anda terlebih dahulu untuk melihat pesanan.</p>
        <Link to="/login" className="btn-primary">Masuk Sekarang</Link>
      </div>
    );
  }

  if (loading) {
    return <div className="loading-spinner-container container">Memuat Pesanan...</div>;
  }

  return (
    <div className="profile-page-container container">
      <h1 className="profile-page-title">AKUN SAYA</h1>

      <div className="profile-page-layout">
        {/* Sidebar Nav */}
        <aside className="profile-sidebar-nav">
          <div className="profile-brief-info">
            <img src={user.avatar} alt={user.full_name} className="profile-avatar-large" />
            <div className="brief-details">
              <h4>{user.full_name}</h4>
              <p>{user.email}</p>
            </div>
          </div>
          
          <nav className="profile-sidebar-links">
            <Link to="/profile" className="profile-nav-link">
              <User size={18} /> <span>Profil Saya</span>
            </Link>
            <Link to="/orders" className="profile-nav-link active">
              <Package size={18} /> <span>Pesanan Saya</span>
            </Link>
            <Link to="/wishlist" className="profile-nav-link">
              <Heart size={18} /> <span>Wishlist</span>
            </Link>
            <hr className="nav-divider" />
            <button onClick={handleLogout} className="profile-logout-btn">
              <LogOut size={18} /> <span>Keluar</span>
            </button>
          </nav>
        </aside>

        {/* Content Box */}
        <main className="profile-content-box">
          <h3>PESANAN SAYA</h3>
          <p className="subtitle">Lacak status pengiriman dan riwayat pembelian kacamata premium Anda.</p>
          <hr className="divider" />

          {checkoutSuccess && (
            <div className="checkout-success-alert">
              <CheckCircleLogo />
              <div>
                <h4>Pembayaran Berhasil!</h4>
                <p>Pesanan Anda telah kami terima dan akan segera diproses. Terima kasih telah berbelanja di Akara.co.</p>
              </div>
            </div>
          )}

          {orders.length > 0 ? (
            <div className="orders-history-list">
              {orders.map((order) => {
                 const canCancel = (order.status === 'Menunggu' || order.status === 'Diproses') && (order.cancel_status === 'Tidak Ada' || order.cancel_status === 'Pembatalan Ditolak');
                const canRefund = (order.status === 'Dikirim' || order.status === 'Diterima' || order.status === 'Selesai') && order.return_status === 'Tidak Ada';

                return (
                  <div key={order.id} className="order-history-card">
                    {/* Card Header */}
                    <div className="order-card-header">
                      <div className="order-meta-info">
                        <span className="order-id-label">{order.id}</span>
                        <span className="order-date-label">{order.date}</span>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {/* Order Status */}
                        <span className={`order-status-badge ${getOrderStatusClass(order.status)}`}>
                          Status: {order.status}
                        </span>
                        {/* Payment Status */}
                        <span className={`order-status-badge ${getPaymentStatusClass(order.payment_status)}`}>
                          Bayar: {order.payment_status}
                        </span>
                        {/* Return Status */}
                        {order.return_status && order.return_status !== 'Tidak Ada' && (
                          <span className={`order-status-badge ${getReturnStatusClass(order.return_status)}`}>
                            Retur: {order.return_status}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Pending Request Warning Banners */}
                    {order.cancel_status === 'Mengajukan Pembatalan' && (
                      <div style={{ padding: '10px 20px', backgroundColor: '#FEFCBF', color: '#B7791F', fontSize: '0.8rem', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                        <strong>Menunggu Persetujuan Pembatalan:</strong> Permintaan Anda sedang diperiksa oleh admin. <br />
                        <span style={{ fontSize: '0.75rem', color: '#744210' }}>Alasan: "{order.cancel_reason}"</span>
                      </div>
                    )}
                    {order.return_status === 'Mengajukan Retur' && (
                      <div style={{ padding: '10px 20px', backgroundColor: '#E2E8F0', color: '#4A5568', fontSize: '0.8rem', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                        <strong>Menunggu Persetujuan Retur/Refund:</strong> Permintaan pengembalian barang sedang ditinjau admin. <br />
                        <span style={{ fontSize: '0.75rem', color: '#2D3748' }}>Alasan: "{order.refund_reason}"</span>
                      </div>
                    )}
                    {order.return_status === 'Retur Disetujui' && (
                      <div style={{ padding: '10px 20px', backgroundColor: '#EBF8FF', color: '#2B6CB0', fontSize: '0.8rem', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                        <strong>Permintaan Retur Disetujui:</strong> Silakan kirim barang Anda kembali ke alamat toko. Menunggu verifikasi penerimaan barang oleh admin.
                      </div>
                    )}
                    {order.return_status === 'Barang Dikembalikan' && (
                      <div style={{ padding: '10px 20px', backgroundColor: '#C6F6D5', color: '#22543D', fontSize: '0.8rem', borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                        <strong>Barang Telah Dikembalikan:</strong> Produk berhasil diverifikasi kembali di toko.
                      </div>
                    )}

                    {/* Card Items */}
                    <div className="order-card-items-list">
                      {order.items.map((item, idx) => {
                        const itemPrice = item.product.promo_price || item.product.price;
                        return (
                          <div key={idx} className="order-card-item-row">
                            <img src={item.product.thumbnail} alt={item.product.name} />
                            <div className="item-details">
                              <h4>{item.product.name}</h4>
                              <p className="item-color">Warna: {item.product.color || 'Black'}</p>
                              <p className="item-qty-price">{item.quantity} x {formatCurrency(itemPrice)}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Card Footer */}
                    <div className="order-card-footer">
                      <div className="order-shipping-summary">
                        <p className="recipient-name">Penerima: <strong>{order.recipient?.recipient_name}</strong></p>
                        <p className="recipient-addr">{order.recipient?.address}, {order.recipient?.city}</p>
                        {order.tracking_number && (
                          <p className="order-tracking-number" style={{ marginTop: '6px', color: '#2B6CB0', fontWeight: 'bold' }}>
                            No. Resi Pengiriman: <span style={{ textDecoration: 'underline' }}>{order.tracking_number}</span>
                          </p>
                        )}
                      </div>
                      <div className="order-total-block">
                        <span className="total-label">Total Belanja</span>
                        <span className="total-amount-val">{formatCurrency(order.total)}</span>
                      </div>
                    </div>

                    {/* Order Action Buttons Row */}
                    {(canCancel || canRefund) && (
                      <div className="order-actions-row">
                        {canCancel && (
                          <button 
                            onClick={() => handleCancelOrder(order.db_id)}
                            className="btn-order-action btn-cancel"
                          >
                            Batalkan Pesanan
                          </button>
                        )}
                        {canRefund && (
                          <button 
                            onClick={() => handleRefundOrder(order.db_id)}
                            className="btn-order-action btn-refund"
                          >
                            Ajukan Retur/Refund
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-orders-state text-center pt-40 pb-40">
              <FileText size={48} className="text-muted mb-16" />
              <p>Anda belum pernah melakukan pesanan.</p>
              <Link to="/pria" className="btn-secondary mt-20 inline-block">Mulai Belanja</Link>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// Simple success icon SVG
const CheckCircleLogo = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="28" 
    height="28" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#4E8752" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

export default Orders;

