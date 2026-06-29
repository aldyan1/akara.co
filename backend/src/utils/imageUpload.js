const fs = require('fs');
const path = require('path');

/**
 * Saves a base64 image to the filesystem and returns the URL.
 * If the input is not a base64 string, it returns it as-is.
 * @param {string} base64Str - The base64 image string or URL.
 * @param {string} subfolder - Subfolder inside uploads (e.g., 'products', 'categories', 'promos', 'banners')
 * @returns {string} The public URL path of the image.
 */
const saveBase64Image = (base64Str, subfolder) => {
  if (!base64Str) return '';
  
  // If it's already a URL or path, don't do anything
  if (!base64Str.startsWith('data:image/')) {
    return base64Str;
  }

  try {
    // Extract base64 data and mime type
    const matches = base64Str.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return base64Str; // Return as-is if invalid base64 format
    }

    const mimeType = matches[1];
    const base64Data = matches[2];
    const buffer = Buffer.from(base64Data, 'base64');

    // Determine file extension
    let extension = 'png';
    if (mimeType.includes('jpeg') || mimeType.includes('jpg')) {
      extension = 'jpg';
    } else if (mimeType.includes('gif')) {
      extension = 'gif';
    } else if (mimeType.includes('webp')) {
      extension = 'webp';
    } else if (mimeType.includes('svg')) {
      extension = 'svg';
    }

    // Ensure uploads directory exists
    const uploadsDir = path.join(__dirname, '../../uploads', subfolder);
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Generate unique filename
    const filename = `${Date.now()}-${Math.round(Math.random() * 1E9)}.${extension}`;
    const filePath = path.join(uploadsDir, filename);

    // Save file
    fs.writeFileSync(filePath, buffer);

    // Return the relative URL path
    return `http://localhost:5000/uploads/${subfolder}/${filename}`;
  } catch (error) {
    console.error('Error saving base64 image:', error);
    return base64Str; // Fallback to raw string on error
  }
};

module.exports = { saveBase64Image };
