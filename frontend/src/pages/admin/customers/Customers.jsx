import React, { useState, useEffect } from 'react';
import { userService } from '../../../services/userService';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  const MOCK_FALLBACK_CUSTOMERS = [
    { id: 1, full_name: 'Budi Santoso', email: 'budi@gmail.com', phone: '081234567890', createdAt: '2026-05-20T00:00:00.000Z' },
    { id: 2, full_name: 'Dewi Lestari', email: 'dewi@gmail.com', phone: '081398765432', createdAt: '2026-05-18T00:00:00.000Z' },
    { id: 3, full_name: 'Rian Hidayat', email: 'rian@gmail.com', phone: '081122334455', createdAt: '2026-05-15T00:00:00.000Z' },
    { id: 4, full_name: 'Siti Aminah', email: 'siti@gmail.com', phone: '081555666777', createdAt: '2026-05-10T00:00:00.000Z' }
  ];

  const loadCustomers = async () => {
    try {
      const data = await userService.getAll();
      // Show only customers (exclude admins)
      const onlyCustomers = data.filter(u => u.role === 'customer');
      setCustomers(onlyCustomers);
    } catch (error) {
      console.warn('API error loading customers, using fallback:', error.message);
      setCustomers(MOCK_FALLBACK_CUSTOMERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch (e) {
      return dateStr;
    }
  };

  if (loading) {
    return <div className="loading-spinner-container">Memuat Pelanggan...</div>;
  }

  return (
    <div className="admin-products-container">
      <div className="products-title-row">
        <h2>Kelola Pelanggan</h2>
      </div>

      <div className="admin-table-card">
        <table className="admin-products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama Lengkap</th>
              <th>Email</th>
              <th>Nomor HP</th>
              <th>Tanggal Daftar</th>
            </tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td><strong>{c.full_name}</strong></td>
                <td>{c.email}</td>
                <td>{c.phone || '-'}</td>
                <td>{formatDate(c.createdAt || c.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customers;
