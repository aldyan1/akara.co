const Product = require('../models/Product');
const ProductImage = require('../models/ProductImage');
const Category = require('../models/Category');
const Review = require('../models/Review');
const { saveBase64Image } = require('../utils/imageUpload');

// Get all products
const getAllProducts = async (req, res) => {
  const { category, status } = req.query;
  const where = {};
  if (status) where.status = status;

  try {
    let products = await Product.findAll({
      where,
      include: [
        { model: Category, attributes: ['name', 'slug'] },
        { model: ProductImage, attributes: ['image_url'] }
      ]
    });
    
    // Filter by category slug if requested
    if (category) {
      products = products.filter(p => p.Category && p.Category.slug === category);
    }
    
    // Map response to match frontend expectations (colors, images arrays, rating, reviews_count)
    const formatted = await Promise.all(products.map(async p => {
      const plain = p.get({ plain: true });
      const reviews = await Review.findAll({ where: { product_id: p.id } });
      const reviews_count = reviews.length;
      const rating = reviews_count > 0 
        ? Number((reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews_count).toFixed(1)) 
        : 0;
      return {
        ...plain,
        rating,
        reviews_count,
        colors: plain.color ? [plain.color] : ['Black'],
        images: plain.ProductImages && plain.ProductImages.length > 0
          ? plain.ProductImages.map(img => img.image_url)
          : [plain.thumbnail]
      };
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get product by slug
const getProductBySlug = async (req, res) => {
  const { slug } = req.params;
  try {
    const product = await Product.findOne({
      where: { slug },
      include: [
        { model: Category, attributes: ['name', 'slug'] },
        { model: ProductImage, attributes: ['image_url'] }
      ]
    });

    if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan.' });

    const plain = product.get({ plain: true });
    const reviews = await Review.findAll({ where: { product_id: product.id } });
    const reviews_count = reviews.length;
    const rating = reviews_count > 0 
      ? Number((reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews_count).toFixed(1)) 
      : 0;

    const formatted = {
      ...plain,
      rating,
      reviews_count,
      colors: plain.color ? [plain.color] : ['Black'],
      images: plain.ProductImages && plain.ProductImages.length > 0
        ? plain.ProductImages.map(img => img.image_url)
        : [plain.thumbnail]
    };

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create product
const createProduct = async (req, res) => {
  const { name, category_id, subcategory, price, promo_price, stock, description, frame_type, color, thumbnail, images } = req.body;
  const slug = name.toLowerCase().replace(/\s+/g, '-');
  try {
    const thumbnailPath = saveBase64Image(thumbnail, 'products');
    const product = await Product.create({
      name,
      slug,
      category_id,
      subcategory,
      price,
      promo_price: promo_price || null,
      stock,
      description,
      frame_type,
      color,
      thumbnail: thumbnailPath,
      status: 'active'
    });

    // Handle multiple gallery images
    if (images && Array.isArray(images) && images.length > 0) {
      for (const imgUrl of images) {
        if (imgUrl) {
          const galleryPath = saveBase64Image(imgUrl, 'products');
          await ProductImage.create({
            product_id: product.id,
            image_url: galleryPath
          });
        }
      }
    } else if (thumbnailPath) {
      // Automatically create a default gallery image referencing the thumbnail
      await ProductImage.create({
        product_id: product.id,
        image_url: thumbnailPath
      });
    }

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update product
const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, category_id, subcategory, price, promo_price, stock, description, frame_type, color, thumbnail, status, images } = req.body;
  const slug = name ? name.toLowerCase().replace(/\s+/g, '-') : undefined;
  
  try {
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan.' });

    const thumbnailPath = thumbnail !== undefined ? saveBase64Image(thumbnail, 'products') : undefined;
    await product.update({
      name,
      slug,
      category_id,
      subcategory,
      price,
      promo_price: promo_price === '' ? null : promo_price,
      stock,
      description,
      frame_type,
      color,
      thumbnail: thumbnailPath,
      status
    });

    // Handle multiple gallery images update if provided
    if (images && Array.isArray(images)) {
      // Delete existing gallery images
      await ProductImage.destroy({ where: { product_id: id } });
      
      // Insert new gallery images
      for (const imgUrl of images) {
        if (imgUrl) {
          const galleryPath = saveBase64Image(imgUrl, 'products');
          await ProductImage.create({
            product_id: id,
            image_url: galleryPath
          });
        }
      }
    }

    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete product
const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan.' });

    await product.destroy();
    res.json({ message: 'Produk berhasil dihapus.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct
};
