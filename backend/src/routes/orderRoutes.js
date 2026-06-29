const express = require('express');
const { 
  createOrder, 
  getMyOrders, 
  getAllOrders, 
  updateOrderStatus,
  requestCancelOrder,
  requestRefundOrder,
  confirmOrderReceived
} = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/my', protect, getMyOrders);
router.get('/', protect, admin, getAllOrders);
router.put('/:id', protect, admin, updateOrderStatus);

// User actions
router.put('/:id/cancel', protect, requestCancelOrder);
router.put('/:id/refund', protect, requestRefundOrder);
router.put('/:id/receive', protect, confirmOrderReceived);

module.exports = router;
