const Banner = require('../models/Banner');
const { saveBase64Image } = require('../utils/imageUpload');

// Get all banners
const getAllBanners = async (req, res) => {
  try {
    const banners = await Banner.findAll();
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a banner
const createBanner = async (req, res) => {
  const { title, subtitle, image, button_text, button_link, status } = req.body;

  if (!title || !image) {
    return res.status(400).json({ message: 'Judul dan gambar banner wajib diisi.' });
  }

  try {
    const imagePath = saveBase64Image(image, 'banners');
    const banner = await Banner.create({
      title,
      subtitle,
      image: imagePath,
      button_text,
      button_link,
      status: status || 'active'
    });
    res.status(201).json(banner);
  } catch (error) {
    console.error('Create banner error:', error);
    res.status(400).json({ message: error.message });
  }
};

// Update a banner
const updateBanner = async (req, res) => {
  const { id } = req.params;
  const { title, subtitle, image, button_text, button_link, status } = req.body;

  if (!title || !image) {
    return res.status(400).json({ message: 'Judul dan gambar banner wajib diisi.' });
  }

  try {
    const banner = await Banner.findByPk(id);
    if (!banner) return res.status(404).json({ message: 'Banner tidak ditemukan.' });

    const imagePath = saveBase64Image(image, 'banners');
    await banner.update({ title, subtitle, image: imagePath, button_text, button_link, status });
    res.json(banner);
  } catch (error) {
    console.error('Update banner error:', error);
    res.status(400).json({ message: error.message });
  }
};

// Delete a banner
const deleteBanner = async (req, res) => {
  const { id } = req.params;
  try {
    const banner = await Banner.findByPk(id);
    if (!banner) return res.status(404).json({ message: 'Banner tidak ditemukan.' });

    await banner.destroy();
    res.json({ message: 'Banner berhasil dihapus.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllBanners,
  createBanner,
  updateBanner,
  deleteBanner
};
