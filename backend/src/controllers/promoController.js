const Promo = require('../models/Promo');
const { saveBase64Image } = require('../utils/imageUpload');

// Get all promos
const getAllPromos = async (req, res) => {
  try {
    const promos = await Promo.findAll();
    res.json(promos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a promo
const createPromo = async (req, res) => {
  const { title, description, discount_percent, start_date, end_date, status, image } = req.body;
  try {
    const imagePath = saveBase64Image(image, 'promos');
    const promo = await Promo.create({ title, description, discount_percent, start_date, end_date, status: status || 'active', image: imagePath });
    res.status(201).json(promo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a promo
const updatePromo = async (req, res) => {
  const { id } = req.params;
  const { title, description, discount_percent, start_date, end_date, status, image } = req.body;
  try {
    const promo = await Promo.findByPk(id);
    if (!promo) return res.status(404).json({ message: 'Promo tidak ditemukan.' });

    const imagePath = image !== undefined ? saveBase64Image(image, 'promos') : undefined;
    await promo.update({ title, description, discount_percent, start_date, end_date, status, image: imagePath });
    res.json(promo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a promo
const deletePromo = async (req, res) => {
  const { id } = req.params;
  try {
    const promo = await Promo.findByPk(id);
    if (!promo) return res.status(404).json({ message: 'Promo tidak ditemukan.' });

    await promo.destroy();
    res.json({ message: 'Promo berhasil dihapus.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllPromos,
  createPromo,
  updatePromo,
  deletePromo
};
