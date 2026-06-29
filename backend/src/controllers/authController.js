const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res) => {
  const { full_name, email, phone, password } = req.body;

  try {
    // Check if email already exists
    const userExists = await User.findOne({ where: { email } });

    if (userExists) {
      return res.status(400).json({ message: 'Email sudah terdaftar.' });
    }

    // Create user
    const user = await User.create({
      full_name,
      email,
      phone,
      password,
      role: 'customer' // default role
    });

    if (user) {
      res.status(201).json({
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
        token: generateToken(user.id, user.role)
      });
    } else {
      res.status(400).json({ message: 'Gagal membuat pengguna, data tidak valid.' });
    }
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ where: { email } });

    if (user && (await user.comparePassword(password))) {
      res.json({
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
        token: generateToken(user.id, user.role)
      });
    } else {
      res.status(401).json({ message: 'Email atau kata sandi salah.' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    if (user) {
      res.json({
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar
      });
    } else {
      res.status(404).json({ message: 'Pengguna tidak ditemukan.' });
    }
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// Helper function to seed admin if not exists
const seedAdmin = async () => {
  try {
    const adminEmail = 'admin123@gmail.com';
    const admin = await User.findOne({ where: { email: adminEmail } });

    if (!admin) {
      console.log('Seeding admin user into database...');
      await User.create({
        full_name: 'Admin Akara',
        email: adminEmail,
        phone: '081122334455',
        password: 'admin123', // Will be hashed by Sequelize model hook
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
      });
      console.log('Admin user seeded successfully!');
    }
  } catch (error) {
    console.error('Seeding admin failed:', error);
  }
};

// @desc    Get all users (Admin only)
// @route   GET /api/auth/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['password'] }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  getAllUsers,
  seedAdmin
};
