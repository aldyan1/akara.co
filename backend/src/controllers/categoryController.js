const Category = require('../models/Category');
const { saveBase64Image } = require('../utils/imageUpload');

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a category
const createCategory = async (req, res) => {
  const { name, description, image } = req.body;
  const slug = name.toLowerCase().replace(/\s+/g, '-');
  try {
    const imagePath = saveBase64Image(image, 'categories');
    const category = await Category.create({ name, slug, description, image: imagePath });
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a category
const updateCategory = async (req, res) => {
  const { id } = req.params;
  const { name, description, image } = req.body;
  const slug = name ? name.toLowerCase().replace(/\s+/g, '-') : undefined;
  try {
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Kategori tidak ditemukan.' });

    const imagePath = image !== undefined ? saveBase64Image(image, 'categories') : undefined;
    await category.update({ name, slug, description, image: imagePath });
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a category
const deleteCategory = async (req, res) => {
  const { id } = req.params;
  try {
    const category = await Category.findByPk(id);
    if (!category) return res.status(404).json({ message: 'Kategori tidak ditemukan.' });

  const Product = require('../models/Product'); // import Product model

  // Set category_id of related products to NULL before deleting the category
  await Product.update({ category_id: null }, { where: { category_id: id } });
  await category.destroy();
  res.json({ message: 'Kategori berhasil dihapus.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory
};
