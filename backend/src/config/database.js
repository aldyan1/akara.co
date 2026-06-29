const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'akara_co',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false, // Set to console.log to see SQL queries in console
    define: {
      timestamps: true,
      underscored: true, // matches created_at and updated_at naming style
    },
    dialectOptions: {
      decimalNumbers: true, // ensures DECIMAL columns return numbers, not strings
    }
  }
);

module.exports = sequelize;
