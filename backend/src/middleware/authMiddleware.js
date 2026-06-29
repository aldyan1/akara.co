const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config();

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'akara_co_premium_secret_key_2026');

      // Get user from the token, exclude password
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] }
      });

      if (!req.user) {
        return res.status(401).json({ message: 'Tidak diotorisasi, pengguna tidak ditemukan.' });
      }

      next();
    } catch (error) {
      console.error('Auth verification error:', error);
      return res.status(401).json({ message: 'Tidak diotorisasi, token tidak valid.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Tidak diotorisasi, tidak ada token.' });
  }
};

module.exports = { protect };
