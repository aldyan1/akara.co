const express = require('express');
const { getAllPromos, createPromo, updatePromo, deletePromo } = require('../controllers/promoController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

router.get('/', getAllPromos);
router.post('/', protect, admin, createPromo);
router.put('/:id', protect, admin, updatePromo);
router.delete('/:id', protect, admin, deletePromo);

module.exports = router;
