const jwt = require('jsonwebtoken');
require('dotenv').config();

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'akara_co_premium_secret_key_2026',
    { expiresIn: '30d' }
  );
};

module.exports = generateToken;
