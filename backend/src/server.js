const app = require('./app');
const sequelize = require('./config/database');
const mysql = require('mysql2/promise');
require('dotenv').config();

// Load models to establish relationships
const User = require('./models/User');
const Category = require('./models/Category');
const Product = require('./models/Product');
const ProductImage = require('./models/ProductImage');
const Promo = require('./models/Promo');
const Banner = require('./models/Banner');
const Order = require('./models/Order');
const OrderItem = require('./models/OrderItem');
const Review = require('./models/Review');

// Establish Model Relationships
Category.hasMany(Product, { foreignKey: 'category_id', onDelete: 'SET NULL' });
Product.belongsTo(Category, { foreignKey: 'category_id' });

Product.hasMany(ProductImage, { foreignKey: 'product_id', onDelete: 'CASCADE' });
ProductImage.belongsTo(Product, { foreignKey: 'product_id' });

User.hasMany(Order, { foreignKey: 'user_id', onDelete: 'CASCADE' });
Order.belongsTo(User, { foreignKey: 'user_id' });

Order.hasMany(OrderItem, { foreignKey: 'order_id', onDelete: 'CASCADE' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

Product.hasMany(OrderItem, { foreignKey: 'product_id', onDelete: 'SET NULL' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id' });

Product.hasMany(Review, { foreignKey: 'product_id', onDelete: 'CASCADE' });
Review.belongsTo(Product, { foreignKey: 'product_id' });
User.hasMany(Review, { foreignKey: 'user_id', onDelete: 'SET NULL' });
Review.belongsTo(User, { foreignKey: 'user_id' });

const PORT = process.env.PORT || 5000;

// Database seeder logic
const seedDatabase = async () => {
  try {
    // 1. Seed Admin User
    const adminEmail = 'admin123@gmail.com';
    const admin = await User.findOne({ where: { email: adminEmail } });
    if (!admin) {
      console.log('Seeding admin user...');
      await User.create({
        full_name: 'Admin Akara',
        email: adminEmail,
        phone: '081122334455',
        password: 'admin123', // Hashed by hook
        role: 'admin',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
      });
    }

    // 2. Seed Categories
    const categoryCount = await Category.count();
    if (categoryCount === 0) {
      console.log('Seeding categories...');
      await Category.bulkCreate([
        { id: 1, name: 'Pria', slug: 'pria', description: 'Koleksi kacamata premium untuk pria modern.', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80' },
        { id: 2, name: 'Wanita', slug: 'wanita', description: 'Koleksi kacamata elegan untuk wanita.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80' },
        { id: 3, name: 'Unisex', slug: 'unisex', description: 'Desain kacamata minimalis cocok untuk siapa saja.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80' },
        { id: 4, name: 'Sunglasses', slug: 'sunglasses', description: 'Perlindungan maksimal dari sinar UV dengan gaya maksimal.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80' }
      ]);
    } else {
      // Set default images for existing categories without them
      await Category.update({ image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80' }, { where: { id: 1, image: null } });
      await Category.update({ image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80' }, { where: { id: 2, image: null } });
      await Category.update({ image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80' }, { where: { id: 3, image: null } });
      await Category.update({ image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80' }, { where: { id: 4, image: null } });
    }

    // 3. Seed Products & Gallery
    const productCount = await Product.count();
    if (productCount === 0) {
      console.log('Seeding products...');
      await Product.bulkCreate([
        {
          id: 1,
          category_id: 1,
          name: 'Akara Classic Black',
          slug: 'akara-classic-black',
          description: 'Akara Classic Black hadir dengan desain timeless yang memadukan gaya klasik dan modern. Cocok digunakan untuk aktivitas sehari-hari maupun acara formal.',
          price: 399000,
          promo_price: 299000,
          stock: 25,
          frame_type: 'Square',
          color: 'Black',
          subcategory: 'Formal',
          thumbnail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
          status: 'active'
        },
        {
          id: 2,
          category_id: 1,
          name: 'Akara Elite Gold',
          slug: 'akara-elite-gold',
          description: 'Kacamata dengan frame metal berwarna emas premium yang memberikan impresi mewah dan berkelas pada penampilan Anda.',
          price: 349000,
          promo_price: null,
          stock: 12,
          frame_type: 'Aviator',
          color: 'Gold',
          subcategory: 'Formal',
          thumbnail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80',
          status: 'active'
        },
        {
          id: 3,
          category_id: 2,
          name: 'Akara Urban Grey',
          slug: 'akara-urban-grey',
          description: 'Desain minimalis modern dengan warna abu-abu transparan yang anggun. Sangat ringan dan nyaman digunakan seharian.',
          price: 279000,
          promo_price: null,
          stock: 18,
          frame_type: 'Round',
          color: 'Grey',
          subcategory: 'Casual',
          thumbnail: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80',
          status: 'active'
        },
        {
          id: 4,
          category_id: 2,
          name: 'Akara Titan Brown',
          slug: 'akara-titan-brown',
          description: 'Bingkai kacamata tebal berwarna cokelat tortoise klasik yang memikat. Sentuhan retro-modern yang menyempurnakan outfit Anda.',
          price: 319000,
          promo_price: null,
          stock: 8,
          frame_type: 'Rectangle',
          color: 'Brown',
          subcategory: 'Vintage',
          thumbnail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
          status: 'active'
        },
        {
          id: 5,
          category_id: 3,
          name: 'Akara Vision Clear',
          slug: 'akara-vision-clear',
          description: 'Frame transparan dengan lensa anti radiasi sinar biru (gadget/laptop). Pilihan cerdas untuk pekerja kreatif dan profesional.',
          price: 299000,
          promo_price: null,
          stock: 30,
          frame_type: 'Square',
          color: 'Clear',
          subcategory: 'Blue Light',
          thumbnail: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80',
          status: 'active'
        },
        {
          id: 6,
          category_id: 3,
          name: 'Akara Nordic Silver',
          slug: 'akara-nordic-silver',
          description: 'Desain minimalis ala Skandinavia dengan frame metal perak ringan. Memberikan tampilan yang bersih, modern, dan profesional.',
          price: 329000,
          promo_price: null,
          stock: 15,
          frame_type: 'Round',
          color: 'Silver',
          subcategory: 'Casual',
          thumbnail: 'https://images.unsplash.com/photo-1533976861246-3b4a5d997e5a?w=600&q=80',
          status: 'active'
        },
        {
          id: 7,
          category_id: 1,
          name: 'Akara Minimalist Black',
          slug: 'akara-minimalist-black',
          description: 'Kacamata super ramping dengan berat sangat ringan. Dirancang khusus untuk kenyamanan maksimal tanpa mengurangi estetika elegan.',
          price: 249000,
          promo_price: null,
          stock: 20,
          frame_type: 'Rectangle',
          color: 'Black',
          subcategory: 'Casual',
          thumbnail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80',
          status: 'active'
        },
        {
          id: 8,
          category_id: 1,
          name: 'Akara Sport Black',
          slug: 'akara-sport-black',
          description: 'Didukung grip hidung karet anti slip, kacamata ini cocok untuk olahraga, berkendara, dan aktivitas outdoor ekstrem lainnya.',
          price: 299000,
          promo_price: null,
          stock: 14,
          frame_type: 'Aviator',
          color: 'Black',
          subcategory: 'Sport',
          thumbnail: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80',
          status: 'active'
        }
      ]);

      console.log('Seeding product gallery images...');
      await ProductImage.bulkCreate([
        { id: 1, product_id: 1, image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80' },
        { id: 2, product_id: 1, image_url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80' },
        { id: 3, product_id: 1, image_url: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80' },
        { id: 4, product_id: 2, image_url: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80' },
        { id: 5, product_id: 3, image_url: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80' },
        { id: 6, product_id: 4, image_url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80' },
        { id: 7, product_id: 5, image_url: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80' },
        { id: 8, product_id: 6, image_url: 'https://images.unsplash.com/photo-1533976861246-3b4a5d997e5a?w=600&q=80' },
        { id: 9, product_id: 7, image_url: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80' },
        { id: 10, product_id: 8, image_url: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80' }
      ]);
    } else {
      console.log('Verifying subcategories for existing products...');
      await Product.update({ subcategory: 'Formal' }, { where: { id: 1, subcategory: null } });
      await Product.update({ subcategory: 'Formal' }, { where: { id: 2, subcategory: null } });
      await Product.update({ subcategory: 'Casual' }, { where: { id: 3, subcategory: null } });
      await Product.update({ subcategory: 'Vintage' }, { where: { id: 4, subcategory: null } });
      await Product.update({ subcategory: 'Blue Light' }, { where: { id: 5, subcategory: null } });
      await Product.update({ subcategory: 'Casual' }, { where: { id: 6, subcategory: null } });
      await Product.update({ subcategory: 'Casual' }, { where: { id: 7, subcategory: null } });
      await Product.update({ subcategory: 'Sport' }, { where: { id: 8, subcategory: null } });
    }

    // 4. Seed Banners
    const bannerCount = await Banner.count();
    if (bannerCount === 0) {
      console.log('Seeding banners...');
      await Banner.bulkCreate([
        {
          id: 1,
          title: 'SEE THE WORLD IN STYLE',
          subtitle: 'Koleksi kacamata premium untuk gaya modern Anda.',
          image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80',
          button_text: 'SHOP PRIA',
          button_link: '/pria',
          status: 'active'
        },
        {
          id: 2,
          title: 'NEW SUNGLASSES OUT NOW',
          subtitle: 'Proteksi UV optimal dengan desain yang tak lekang oleh waktu.',
          image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=1600&q=80',
          button_text: 'SHOP WANITA',
          button_link: '/wanita',
          status: 'active'
        }
      ]);
    }

    // 5. Seed Promos
    const promoCount = await Promo.count();
    if (promoCount === 0) {
      console.log('Seeding promos...');
      await Promo.create({
        id: 1,
        title: 'Diskon Akhir Tahun 50%',
        discount_percent: 50,
        start_date: '2026-06-01',
        end_date: '2026-07-31',
        status: 'active',
        image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80'
      });
    } else {
      // Set default image for existing promo without it
      await Promo.update({ image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80' }, { where: { id: 1, image: null } });
    }

    // 6. Seed Reviews
    const reviewCount = await Review.count();
    if (reviewCount === 0) {
      console.log('Seeding reviews...');
      await Review.bulkCreate([
        { product_id: 1, name: 'Siti Rahma', rating: 5, comment: 'Kacamatanya keren banget, pas di wajah dan kerasa premium. Pengiriman juga cepat sekali!' },
        { product_id: 1, name: 'Doni Kusuma', rating: 5, comment: 'Sangat recommended. Lensanya jernih banget, frame terasa kokoh.' },
        { product_id: 1, name: 'Rian Hidayat', rating: 4, comment: 'Bahannya bagus, tapi ukuran agak kekecilan sedikit di kepala saya. Overall memuaskan.' },
        { product_id: 8, name: 'Budi Santoso', rating: 5, comment: 'Kacamata olahraga terbaik! Dipakai lari tidak gampang merosot. Lensa polarized-nya sangat membantu mengurangi silau.' },
        { product_id: 8, name: 'Anita Wijaya', rating: 4, comment: 'Sangat nyaman untuk sepedaan. Ringan sekali.' }
      ]);
    }

    console.log('Initial database seeding successfully verified.');
  } catch (error) {
    console.error('Seeding database failed:', error);
  }
};

// Sync database and start server
async function startServer() {
  try {
    console.log('Checking database existence...');
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
    });
    
    const dbName = process.env.DB_NAME || 'akara_co';
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    await connection.end();
    console.log(`Database "${dbName}" checked/created successfully.`);

    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    // Sync models
    await sequelize.sync({ force: false });
    console.log('Database models synchronized.');

    // Seed database
    await seedDatabase();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
    });
  } catch (error) {
    console.error('Unable to start the server due to database connection error:', error.message);
    console.log('--------------------------------------------------');
    console.log('TIP: Pastikan MySQL (seperti XAMPP/Laragon) Anda aktif');
    console.log('dan sesuaikan file backend/.env jika diperlukan.');
    console.log('--------------------------------------------------');
    console.log('Attempting to start server in OFFLINE/NO-DB mode...');
    
    app.listen(PORT, () => {
      console.log(`Server is running in offline fallback mode on port ${PORT}.`);
    });
  }
}

startServer();
