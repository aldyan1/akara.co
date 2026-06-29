const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  order_number: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  shipping_cost: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  total_amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  payment_method: {
    type: DataTypes.STRING,
    allowNull: false
  },
  payment_status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Menunggu Pembayaran'
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Menunggu'
  },
  return_status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Tidak Ada'
  },
  cancel_status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Tidak Ada'
  },
  cancel_reason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  refund_reason: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  tracking_number: {
    type: DataTypes.STRING,
    allowNull: true
  },
  recipient_name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  recipient_phone: {
    type: DataTypes.STRING,
    allowNull: false
  },
  province: {
    type: DataTypes.STRING,
    allowNull: false
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  postal_code: {
    type: DataTypes.STRING,
    allowNull: false
  },
  midtrans_order_id: {
    type: DataTypes.STRING,
    allowNull: true
  },
  snap_token: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'orders'
});

module.exports = Order;
