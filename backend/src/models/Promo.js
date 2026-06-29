const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Promo = sequelize.define('Promo', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  discount_percent: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  start_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  end_date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'active'
  },
  image: {
    type: DataTypes.TEXT('long'),
    allowNull: true
  }
}, {
  tableName: 'promos',
  updatedAt: false
});

module.exports = Promo;
