# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# AKARA.CO

Premium Eyewear E-Commerce Platform

Version: 1.0

---

# 1. PROJECT OVERVIEW

## Nama Website

AKARA.CO

## Deskripsi

Akara.co adalah platform e-commerce yang menjual berbagai jenis kacamata premium untuk pria, wanita, dan unisex dengan tampilan modern, elegan, dan minimalis.

Website memungkinkan pengunjung melihat seluruh katalog produk tanpa login, namun pengguna wajib memiliki akun untuk melakukan pembelian.

---

# 2. OBJECTIVE

Tujuan utama:

* Menjual produk kacamata secara online
* Menampilkan citra brand premium
* Mempermudah pelanggan menemukan produk
* Menyediakan sistem pembelian yang aman melalui Midtrans

---

# 3. USER ROLE

## Guest

Dapat:

* Melihat beranda
* Melihat produk
* Melihat promo
* Melihat detail produk
* Search produk

Tidak dapat:

* Menambah keranjang
* Checkout
* Wishlist

---

## Customer

Dapat:

* Login
* Logout
* Keranjang
* Checkout
* Pembayaran Online
* Wishlist
* Riwayat Pesanan
* Edit Profil

---

## Admin

Dapat:

* Mengelola Produk
* Mengelola Kategori
* Mengelola Promo
* Mengelola Banner
* Mengelola Pesanan
* Mengelola Pelanggan
* Melihat Laporan

---

# 4. TECHNOLOGY STACK

## Frontend

React.js 18

Library:

* React Router DOM
* Axios

Styling:

* CSS Module
* Custom CSS

---

## Backend

Node.js

Framework:

Express.js

Library:

* Sequelize
* MySQL2
* JWT
* BcryptJS
* Multer
* CORS
* Midtrans Client

---

## Database

MySQL

---

## Payment Gateway

Midtrans

Metode:

* QRIS
* BCA VA
* BNI VA
* BRI VA
* Mandiri VA

---

# 5. WEBSITE STRUCTURE

## Navbar

Logo AKARA.CO

Menu:

* Beranda
* Pria
* Wanita
* Unisex
* Tentang Kami
* Kontak
* Promo

Icon:

* Search
* Wishlist
* Cart
* Login/Profile

---

# 6. USER PAGES

## Beranda

Section:

1. Hero Banner
2. Service Benefits
3. Category Collection
4. Best Seller
5. New Arrival
6. Promo Banner
7. Newsletter
8. Footer

---

## Pria

Menampilkan produk kategori pria.

Filter:

* Harga
* Frame
* Warna

Sort:

* Terbaru
* Terlaris
* Harga Rendah
* Harga Tinggi

---

## Wanita

Menampilkan produk kategori wanita.

---

## Unisex

Menampilkan produk kategori unisex.

---

## Promo

Menampilkan seluruh produk diskon.

---

## Tentang Kami

Isi:

* Cerita Brand
* Visi
* Misi

---

## Kontak

Menampilkan:

* Alamat
* Email
* WhatsApp
* Form Kontak

---

## Detail Produk

Menampilkan:

* Gallery Produk
* Nama Produk
* Harga
* Harga Promo
* Stok
* Warna
* Deskripsi
* Spesifikasi
* Ulasan

Button:

* Tambah Keranjang
* Beli Sekarang
* Wishlist

---

# 7. AUTHENTICATION

## Register

Field:

* Nama Lengkap
* Email
* Nomor HP
* Password
* Konfirmasi Password

---

## Login

Field:

* Email
* Password

Authentication:

JWT

Password:

Bcrypt Hash

---

# 8. CART SYSTEM

Jika belum login:

Klik Tambah Keranjang

Muncul:

"Silakan login terlebih dahulu untuk melanjutkan pembelian"

Jika sudah login:

Produk masuk keranjang.

---

# 9. CHECKOUT

Data Pengiriman:

* Nama Penerima
* Nomor HP
* Alamat
* Kota
* Provinsi
* Kode Pos

Ringkasan:

* Produk
* Ongkir
* Total

---

# 10. PAYMENT SYSTEM

Menggunakan Midtrans Snap.

Metode Pembayaran:

* QRIS
* BCA Virtual Account
* BNI Virtual Account
* BRI Virtual Account
* Mandiri Virtual Account

Status Pembayaran:

* Pending
* Paid
* Failed
* Expired

Webhook Midtrans akan mengubah status pembayaran secara otomatis.

---

# 11. CUSTOMER PROFILE

Menu:

* Profil Saya
* Pesanan Saya
* Wishlist
* Logout

---

# 12. ORDER HISTORY

Status:

* Menunggu Pembayaran
* Dibayar
* Diproses
* Dikirim
* Selesai
* Dibatalkan

---

# 13. ADMIN PANEL

URL:

/administrator

---

## Dashboard

Statistik:

* Total Produk
* Total Pesanan
* Total Customer
* Total Pendapatan

Grafik:

* Penjualan Bulanan

---

## Produk

CRUD Produk

Field:

* Nama
* Kategori
* Harga
* Harga Promo
* Stok
* Deskripsi
* Gambar

---

## Kategori

CRUD Kategori

Kategori:

* Pria
* Wanita
* Unisex

---

## Promo

CRUD Promo

Field:

* Nama Promo
* Diskon
* Tanggal Mulai
* Tanggal Berakhir

---

## Banner

CRUD Banner Homepage

---

## Pesanan

Melihat seluruh pesanan.

Admin dapat:

* Melihat Detail
* Mengubah Status Pengiriman
* Input Nomor Resi

---

## Pelanggan

Melihat data pelanggan.

---

## Laporan

Filter:

* Harian
* Bulanan
* Tahunan

Export:

* PDF
* Excel

---

# 14. DATABASE TABLE

users

categories

products

product_images

promos

cart

cart_items

orders

order_items

payments

wishlist

reviews

banners

contact_messages

---

# 15. DESIGN SYSTEM

Tema:

Minimalist Luxury Beige

Color:

Primary:
#FFFFFF

Secondary:
#F5F1EC

Accent:
#C8A97E

Text:
#1A1A1A

Border:
#E5E5E5

---

Typography:

Heading:
Playfair Display

Body:
Poppins

---

Style:

* Clean
* Elegant
* Premium
* Responsive
* Modern Fashion Brand

---

# 16. RESPONSIVE

Desktop:
1920px

Laptop:
1440px

Tablet:
768px

Mobile:
375px

Mobile First Design
