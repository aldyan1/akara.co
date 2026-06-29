const express = require('express');
const { getAllProducts, getProductBySlug, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { getProductReviews, createProductReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:slug', getProductBySlug);
router.post('/', protect, admin, createProduct);
router.put('/:id', protect, admin, updateProduct);
router.delete('/:id', protect, admin, deleteProduct);

// Review sub-routes
router.get('/:productId/reviews', getProductReviews);
router.post('/:productId/reviews', protect, createProductReview);

module.exports = router;
