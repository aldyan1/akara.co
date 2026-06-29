-- Database Seed Data for AKARA.CO
-- Inserts default categories and the special admin user
-- Admin credentials: admin123@gmail.com / admin123

USE `akara_co`;

-- Seed Users
-- The password is bcrypt hash of 'admin123'
INSERT INTO `users` (`full_name`, `email`, `phone`, `password`, `role`, `avatar`) 
VALUES (
  'Admin Akara', 
  'admin123@gmail.com', 
  '081122334455', 
  '$2a$10$vN4.t68U7gQ9N0W84bUie.0Gq.hQp/c3Dk5q6E6N6V3P5J7b8Aey.', -- Bcrypt hash of 'admin123'
  'admin', 
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
) ON DUPLICATE KEY UPDATE `id`=`id`;

-- Seed Categories
INSERT INTO `categories` (`name`, `slug`, `description`) 
VALUES 
  ('Pria', 'pria', 'Koleksi kacamata premium untuk pria dengan desain maskulin dan elegan.'),
  ('Wanita', 'wanita', 'Koleksi kacamata wanita modern yang modis dan menawan.'),
  ('Unisex', 'unisex', 'Kacamata dengan gaya versatile yang cocok untuk pria maupun wanita.')
ON DUPLICATE KEY UPDATE `id`=`id`;
