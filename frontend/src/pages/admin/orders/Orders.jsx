import React, { useState, useEffect } from 'react';
import { formatCurrency } from '../../../utils/formatCurrency';
import { orderService } from '../../../services/orderService';
import { Check, X, ShieldAlert, ShoppingBag, Eye, Calendar, User, DollarSign, Package, Truck, CornerDownLeft } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const MOCK_FALLBACK_ORDERS = [
    { id: 1, order_number: 'AKR-20260624-5829', recipient_name: 'Budi Santoso', created_at: '2026-06-24T00:00:00.000Z', total_amount: 299000, status: 'Menunggu', payment_method: 'QRIS', payment_status: 'Sudah Dibayar', return_status: 'Tidak Ada', cancel_status: 'Tidak Ada' },
    { id: 2, order_number: 'AKR-20260623-4920', recipient_name: 'Dewi Lestari', created_at: '2026-06-23T00:00:00.000Z', total_amount: 319000, status: 'Diproses', payment_method: 'COD', payment_status: 'Menunggu Pembayaran', return_status: 'Tidak Ada', cancel_status: 'Tidak Ada' },
    { id: 3, order_number: 'AKR-20260622-1285', recipient_name: 'Rian Hidayat', created_at: '2026-06-22T00:00:00.000Z', total_amount: 678000, status: 'Menunggu', payment_method: 'BCA VA', payment_status: 'Sudah Dibayar', return_status: 'Tidak Ada', cancel_status: 'Mengajukan Pembatalan', cancel_reason: 'Butuh ganti lensa minus' },
    { id: 4, order_number: 'AKR-20260620-9402', recipient_name: 'Siti Aminah', created_at: '2026-06-20T00:00:00.000Z', total_amount: 249000, status: 'Selesai', payment_method: 'COD', payment_status: 'Sudah Dibayar', return_status: 'Tidak Ada', cancel_status: 'Tidak Ada' }
  ];

  const loadOrders = async () => {
    try {
      const data = await orderService.getAll();
      setOrders(data);
    } catch (error) {
      console.warn('API error loading orders, using fallback:', error.message);
      setOrders(MOCK_FALLBACK_ORDERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleUpdateStatus = async (id, data) => {
    setLoading(true);
    try {
      await orderService.updateStatus(id, data);
      await loadOrders();
    } catch (error) {
      console.error('Backend order update failed:', error.message);
      alert('Gagal memperbarui status pesanan: ' + error.message);
      setLoading(false);
    }
  };

  const handleOrderStatusChange = async (id, currentOrder, newStatus) => {
    let tracking_number = currentOrder.tracking_number;
    if (newStatus === 'Dikirim') {
      const resi = window.prompt('Masukkan Nomor Resi Pengiriman (tracking number):', tracking_number || '');
      if (resi === null) return; // cancel
      if (resi.trim() === '') {
        alert('Nomor resi pengiriman wajib diisi saat pesanan dikirim.');
        return;
      }
      tracking_number = resi;
    }

    let payment_status = currentOrder.payment_status;
    // If order is delivered and it's COD, payment becomes Sudah Dibayar
    if (newStatus === 'Diterima' && currentOrder.payment_method === 'COD') {
      payment_status = 'Sudah Dibayar';
    }

    await handleUpdateStatus(id, { 
      status: newStatus, 
      tracking_number,
      payment_status
    });
  };

  const handleApproveCancel = async (order) => {
    const confirmMessage = `Setujui pembatalan pesanan ${order.order_number}?` + 
      (order.payment_status === 'Sudah Dibayar' ? '\n\n*Catatan: Pesanan sudah dibayar, status pembayaran akan diubah ke Refund Diproses.' : '');
    
    if (window.confirm(confirmMessage)) {
      const updates = {
        cancel_status: 'Pembatalan Disetujui',
        status: 'Dibatalkan',
      };
      if (order.payment_status === 'Sudah Dibayar') {
        updates.payment_status = 'Refund Diproses';
      }
      await handleUpdateStatus(order.id, updates);
    }
  };

  const handleRejectCancel = async (order) => {
    if (window.confirm(`Tolak pembatalan pesanan ${order.order_number}?`)) {
      await handleUpdateStatus(order.id, {
        cancel_status: 'Pembatalan Ditolak'
      });
    }
  };

  const handleApproveReturn = async (order) => {
    if (window.confirm(`Setujui permintaan retur untuk pesanan ${order.order_number}?`)) {
      await handleUpdateStatus(order.id, {
        return_status: 'Retur Disetujui'
      });
    }
  };

  const handleVerifyReturned = async (order) => {
    const confirmMessage = `Konfirmasi bahwa barang dari pesanan ${order.order_number} telah diterima kembali di toko dengan kondisi baik?\n\n` +
      `* Tindakan ini akan mengembalikan stok produk ke database.\n` +
      (order.payment_status === 'Sudah Dibayar' && order.payment_method !== 'COD' ? `* Pembayaran bernilai Sudah Dibayar akan diubah ke Refund Diproses untuk diproses refund.` : `* Pembayaran COD akan tetap Menunggu Pembayaran.`);

    if (window.confirm(confirmMessage)) {
      const updates = {
        return_status: 'Barang Dikembalikan'
      };
      if (order.payment_status === 'Sudah Dibayar' && order.payment_method !== 'COD') {
        updates.payment_status = 'Refund Diproses';
      }
      await handleUpdateStatus(order.id, updates);
    }
  };

  const handleProcessRefund = async (order) => {
    const reason = window.prompt(
      'Masukkan keterangan refund dana (misal: Transfer Bank Berhasil, Dana dikembalikan via QRIS, dll):', 
      'Refund berhasil ditransfer'
    );
    if (reason === null) return;
     
    await handleUpdateStatus(order.id, {
      payment_status: 'Refund Selesai',
      refund_reason: reason || 'Refund diproses oleh admin'
    });
  };

  const getStatusClass = (status) => {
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

  const getReturnStatusClass = (status) => {
    switch (status) {
      case 'Mengajukan Retur': return 'status-refund-requested';
      case 'Retur Disetujui': return 'status-refund-approved';
      case 'Barang Dikembalikan': return 'status-completed';
      default: return '';
    }
  };

  const formatStatus = (status) => {
    if (!status) return '';
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return dateStr;
    }
  };

  if (loading && orders.length === 0) {
    return <div className="loading-spinner-container">Memuat Pesanan...</div>;
  }

  return (
    <div className="admin-products-container">
      <div className="products-title-row">
        <div>
          <h2>Kelola Pesanan</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
            Pantau pembayaran, kelola status pengiriman, serta setujui atau tolak pembatalan dan refund pelanggan secara segmented.
          </p>
        </div>
      </div>

      <div className="admin-table-card" style={{ marginTop: '20px' }}>
        <table className="admin-products-table">
          <thead>
            <tr>
              <th>ID Pesanan</th>
              <th>Customer</th>
              <th>Tanggal</th>
              <th>Total</th>
              <th>Metode Bayar</th>
              <th>Status</th>
              <th>Tindakan / Aksi</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              return (
                <tr key={o.id}>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <strong>{o.order_number}</strong>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        ID DB: {o.id}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{o.recipient_name || (o.User?.full_name) || 'Pelanggan'}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {o.recipient_phone || 'No HP N/A'}
                      </span>
                    </div>
                  </td>
                  <td>{formatDate(o.created_at || o.createdAt)}</td>
                  <td>{o.total_amount ? formatCurrency(o.total_amount) : '-'}</td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span>{o.payment_method}</span>
                      <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: o.payment_status === 'Sudah Dibayar' ? '#4E8752' : o.payment_status === 'Refund Diproses' ? '#B7791F' : o.payment_status === 'Refund Selesai' ? '#2B6CB0' : '#B7791F' }}>
                        {o.payment_status?.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className={`status-badge ${getStatusClass(o.status)}`}>
                        Status: {formatStatus(o.status)}
                      </span>
                      {o.return_status && o.return_status !== 'Tidak Ada' && (
                        <span className={`status-badge ${getReturnStatusClass(o.return_status)}`} style={{ fontSize: '0.7rem' }}>
                          Retur: {o.return_status}
                        </span>
                      )}
                      {o.tracking_number && (
                        <span style={{ fontSize: '0.7rem', color: '#2B6CB0', fontWeight: 'bold' }}>
                          Resi: {o.tracking_number}
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {/* Cancel Requested Action */}
                      {o.cancel_status === 'Mengajukan Pembatalan' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', backgroundColor: '#FEFCBF', padding: '8px', borderRadius: '4px', border: '1px solid #F6E05E' }}>
                          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#744210', textAlign: 'left' }}>
                            Minta Batal: "{o.cancel_reason}"
                          </span>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button 
                              onClick={() => handleApproveCancel(o)}
                              style={{ display: 'flex', alignItems: 'center', gap: '2px', padding: '4px 8px', fontSize: '0.7rem', fontWeight: 'bold', backgroundColor: '#E6FFFA', color: '#00A389', border: '1px solid #B2F5EA', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              <Check size={12} /> Setujui
                            </button>
                            <button 
                              onClick={() => handleRejectCancel(o)}
                              style={{ display: 'flex', alignItems: 'center', gap: '2px', padding: '4px 8px', fontSize: '0.7rem', fontWeight: 'bold', backgroundColor: '#FFF5F5', color: '#E53E3E', border: '1px solid #FED7D7', borderRadius: '4px', cursor: 'pointer' }}
                            >
                              <X size={12} /> Tolak
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Return Requested Action */}
                      {o.return_status === 'Mengajukan Retur' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', backgroundColor: '#E2E8F0', padding: '8px', borderRadius: '4px', border: '1px solid #CBD5E0' }}>
                          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#2D3748', textAlign: 'left' }}>
                            Minta Retur: "{o.refund_reason}"
                          </span>
                          <button 
                            onClick={() => handleApproveReturn(o)}
                            style={{ display: 'flex', justifySelf: 'start', alignItems: 'center', gap: '4px', padding: '6px 10px', fontSize: '0.75rem', fontWeight: 'bold', backgroundColor: '#EBF8FF', color: '#2B6CB0', border: '1px solid #BEE3F8', borderRadius: '4px', cursor: 'pointer' }}
                          >
                            Setujui Retur
                          </button>
                        </div>
                      )}

                      {/* Return Approved (Wait for item) Action */}
                      {o.return_status === 'Retur Disetujui' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', backgroundColor: '#EBF8FF', padding: '8px', borderRadius: '4px', border: '1px solid #BEE3F8' }}>
                          <span style={{ fontSize: '0.7rem', color: '#2B6CB0', textAlign: 'left' }}>Retur Disetujui (Kirim barang)</span>
                          <button 
                            onClick={() => handleVerifyReturned(o)}
                            style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 10px', fontSize: '0.75rem', fontWeight: 'bold', backgroundColor: '#E6FFFA', color: '#00A389', border: '1px solid #B2F5EA', borderRadius: '4px', cursor: 'pointer' }}
                          >
                            Verifikasi Barang Diterima
                          </button>
                        </div>
                      )}

                      {/* Payment Status Refunding Action */}
                      {o.payment_status === 'Refund Diproses' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', backgroundColor: '#FED7D7', padding: '8px', borderRadius: '4px', border: '1px solid #FEB2B2' }}>
                          <span style={{ fontSize: '0.7rem', fontWeight: 'bold', color: '#9B2C2C', textAlign: 'left' }}>Perlu Refund Dana</span>
                          <button 
                            onClick={() => handleProcessRefund(o)}
                            style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '6px 10px', fontSize: '0.75rem', fontWeight: 'bold', backgroundColor: '#3182CE', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                          >
                            Proses Refund Selesai
                          </button>
                        </div>
                      )}

                      {/* General Dropdowns for Order & Payment status editing */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px', textAlign: 'left' }}>Order Status:</label>
                          <select 
                            value={o.status}
                            onChange={(e) => handleOrderStatusChange(o.id, o, e.target.value)}
                            style={{ padding: '4px 8px', fontSize: '0.75rem', width: '100%', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer' }}
                          >
                            <option value="Menunggu">Menunggu</option>
                            <option value="Diproses">Diproses</option>
                            <option value="Dikirim">Dikirim</option>
                            <option value="Diterima">Diterima</option>
                            <option value="Selesai">Selesai</option>
                            <option value="Dibatalkan">Dibatalkan</option>
                          </select>
                        </div>
                        
                        <div>
                          <label style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px', textAlign: 'left' }}>Payment Status:</label>
                          <select 
                            value={o.payment_status}
                            onChange={(e) => handleUpdateStatus(o.id, { payment_status: e.target.value })}
                            style={{ padding: '4px 8px', fontSize: '0.75rem', width: '100%', borderRadius: '4px', border: '1px solid var(--border-color)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer' }}
                          >
                            <option value="Menunggu Pembayaran">Menunggu Pembayaran</option>
                            <option value="Sudah Dibayar">Sudah Dibayar</option>
                            <option value="Refund Diproses">Refund Diproses</option>
                            <option value="Refund Selesai">Refund Selesai</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
