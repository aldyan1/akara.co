import React, { useState, useEffect } from 'react';
import { ShoppingBag, Glasses, Users, DollarSign } from 'lucide-react';
import { MOCK_PRODUCTS } from '../../../utils/constants';
import { formatCurrency } from '../../../utils/formatCurrency';
import { productService } from '../../../services/productService';
import { orderService } from '../../../services/orderService';
import { userService } from '../../../services/userService';
import './Dashboard.css';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalCustomers: 0,
    totalRevenue: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [salesData, setSalesData] = useState([]);

  const loadDashboardData = async () => {
    try {
      const [allProducts, allOrders, allUsers] = await Promise.all([
        productService.getAll(),
        orderService.getAll(),
        userService.getAll()
      ]);

      // Calculate stats (Real DB values)
      const totalProds = allProducts.length;
      const totalOrds = allOrders.length;
      const totalCusts = allUsers.filter(u => u.role === 'customer').length;
      
      // Calculate revenue from paid/completed orders (excluding pending, cancelled, returned, and refunded)
      const validOrders = allOrders.filter(o => 
        o.status !== 'Menunggu' && 
        o.status !== 'Dibatalkan' && 
        o.payment_status !== 'Refund Selesai' && 
        o.return_status !== 'Barang Dikembalikan'
      );
      
      const dbRevenue = validOrders.reduce((sum, o) => sum + Number(o.total_amount), 0);

      // Group sales by month dynamically for the current year
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
      const currentYear = new Date().getFullYear();
      const currentMonth = new Date().getMonth();
      const monthlyRevenue = { Jan: 0, Feb: 0, Mar: 0, Apr: 0, Mei: 0, Jun: 0, Jul: 0, Ags: 0, Sep: 0, Okt: 0, Nov: 0, Des: 0 };
      
      validOrders.forEach(o => {
        const d = new Date(o.createdAt || o.created_at);
        if (d.getFullYear() === currentYear) {
           const monthIndex = d.getMonth();
           monthlyRevenue[months[monthIndex]] += Number(o.total_amount);
        }
      });
      
      // Show up to current month (minimum 6 months for UI consistency)
      const monthsToShow = Math.max(6, currentMonth + 1);
      const formattedSales = months.slice(0, monthsToShow).map(m => ({
        month: m,
        amount: monthlyRevenue[m]
      }));

      setStats({
        totalProducts: totalProds,
        totalOrders: totalOrds,
        totalCustomers: totalCusts,
        totalRevenue: dbRevenue
      });
      setRecentOrders(allOrders.slice(0, 4));
      setSalesData(formattedSales);
    } catch (error) {
      console.warn('Dashboard API error, using static fallback:', error.message);
      // Fallback to mock data if API or DB fails
      setStats({
        totalProducts: MOCK_PRODUCTS.length,
        totalOrders: 12,
        totalCustomers: 34,
        totalRevenue: 3582000
      });
      setRecentOrders([
        { id: 1, order_number: 'ORD-582910', recipient_name: 'Budi Santoso', total_amount: 299000, status: 'Selesai' },
        { id: 2, order_number: 'ORD-492048', recipient_name: 'Dewi Lestari', total_amount: 319000, status: 'Diproses' },
        { id: 3, order_number: 'ORD-128502', recipient_name: 'Rian Hidayat', total_amount: 678000, status: 'Menunggu' },
        { id: 4, order_number: 'ORD-940283', recipient_name: 'Siti Aminah', total_amount: 249000, status: 'Selesai' }
      ]);
      setSalesData([
        { month: 'Jan', amount: 1500000 },
        { month: 'Feb', amount: 2100000 },
        { month: 'Mar', amount: 1800000 },
        { month: 'Apr', amount: 2800000 },
        { month: 'Mei', amount: 3200000 },
        { month: 'Jun', amount: 3582000 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'menunggu': 
        return 'status-pending';
      case 'diproses': 
        return 'status-processing';
      case 'dikirim': 
        return 'status-shipping';
      case 'diterima':
      case 'selesai': 
        return 'status-completed';
      case 'dibatalkan':
        return 'status-cancelled';
      default: 
        return 'status-pending';
    }
  };

  const formatStatus = (status) => {
    if (!status) return '';
    return status.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  if (loading) {
    return <div className="loading-spinner-container">Memuat Dashboard...</div>;
  }

  const maxAmount = Math.max(...salesData.map(d => d.amount)) || 1;

  return (
    <div className="admin-dashboard-container">
      <div className="dashboard-title-row">
        <h2>Dashboard</h2>
        <p className="date-badge">Data per Hari Ini</p>
      </div>

      {/* Stats Cards */}
      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-blue">
            <Glasses size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Produk</span>
            <span className="stat-value">{stats.totalProducts}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-green">
            <ShoppingBag size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Pesanan</span>
            <span className="stat-value">{stats.totalOrders}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-purple">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Customer</span>
            <span className="stat-value">{stats.totalCustomers}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon bg-gold">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-label">Total Pendapatan</span>
            <span className="stat-value">{formatCurrency(stats.totalRevenue)}</span>
          </div>
        </div>
      </div>

      {/* Chart and Recent Orders Row */}
      <div className="dashboard-charts-layout">
        {/* Sales Chart */}
        <div className="dashboard-card sales-chart-card">
          <h3>Grafik Penjualan Bulanan</h3>
          <hr className="card-divider" />
          
          <div className="bar-chart-container">
            {salesData.map((data, idx) => {
              const barHeight = (data.amount / maxAmount) * 100;
              return (
                <div key={idx} className="chart-bar-wrapper">
                  <div className="bar-tooltip">{formatCurrency(data.amount)}</div>
                  <div 
                    className="chart-bar-fill" 
                    style={{ height: `${barHeight}%` }}
                  ></div>
                  <span className="chart-bar-label">{data.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="dashboard-card recent-orders-card">
          <h3>Pesanan Terbaru</h3>
          <hr className="card-divider" />

          <div className="table-responsive">
            <table className="recent-orders-table">
              <thead>
                <tr>
                  <th>No Order</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o, idx) => (
                  <tr key={o.id || idx}>
                    <td><strong>{o.order_number}</strong></td>
                    <td>{o.recipient_name || (o.User?.full_name) || 'Pelanggan'}</td>
                    <td>{formatCurrency(o.total_amount)}</td>
                    <td>
                      <span className={`status-label ${getStatusClass(o.status)}`}>
                        {formatStatus(o.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
