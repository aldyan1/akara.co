const Review = require('../models/Review');
const Product = require('../models/Product');

// Get all reviews for a product
const getProductReviews = async (req, res) => {
  const { productId } = req.params;
  try {
    const reviews = await Review.findAll({
      where: { product_id: productId },
      order: [['createdAt', 'DESC']]
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a review for a product
const createProductReview = async (req, res) => {
  const { productId } = req.params;
  const { rating, comment } = req.body;

  if (!rating || !comment) {
    return res.status(400).json({ message: 'Rating dan komentar ulasan harus diisi.' });
  }

  try {
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: 'Produk tidak ditemukan.' });
    }

    const review = await Review.create({
      product_id: productId,
      user_id: req.user ? req.user.id : null,
      name: req.user ? req.user.full_name : 'Guest',
      rating,
      comment
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProductReviews,
  createProductReview
};
