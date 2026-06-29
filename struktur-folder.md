# STRUKTUR FOLDER PROJECT AKARA.CO

akara-co/
│
├── frontend/
│
├── backend/
│
├── database/
│
├── docs/
│
└── README.md

===================================================
FRONTEND (REACT)
================

frontend/
│
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── index.html
│
├── src/
│
│   ├── assets/
│   │
│   │   ├── images/
│   │   │   ├── hero/
│   │   │   ├── banner/
│   │   │   ├── products/
│   │   │   └── categories/
│   │   │
│   │   ├── icons/
│   │   └── fonts/
│
│   ├── components/
│   │
│   │   ├── navbar/
│   │   ├── footer/
│   │   ├── hero/
│   │   ├── product-card/
│   │   ├── category-card/
│   │   ├── search-bar/
│   │   ├── loading/
│   │   ├── modal/
│   │   ├── pagination/
│   │   └── protected-route/
│
│   ├── pages/
│   │
│   │   ├── home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │
│   │   ├── pria/
│   │   │   ├── Pria.jsx
│   │   │   └── Pria.css
│   │
│   │   ├── wanita/
│   │   │   ├── Wanita.jsx
│   │   │   └── Wanita.css
│   │
│   │   ├── unisex/
│   │   │   ├── Unisex.jsx
│   │   │   └── Unisex.css
│   │
│   │   ├── promo/
│   │   │   ├── Promo.jsx
│   │   │   └── Promo.css
│   │
│   │   ├── product-detail/
│   │   │   ├── ProductDetail.jsx
│   │   │   └── ProductDetail.css
│   │
│   │   ├── login/
│   │   │   ├── Login.jsx
│   │   │   └── Login.css
│   │
│   │   ├── register/
│   │   │   ├── Register.jsx
│   │   │   └── Register.css
│   │
│   │   ├── cart/
│   │   │   ├── Cart.jsx
│   │   │   └── Cart.css
│   │
│   │   ├── checkout/
│   │   │   ├── Checkout.jsx
│   │   │   └── Checkout.css
│   │
│   │   ├── profile/
│   │   │   ├── Profile.jsx
│   │   │   └── Profile.css
│   │
│   │   ├── wishlist/
│   │   │   ├── Wishlist.jsx
│   │   │   └── Wishlist.css
│   │
│   │   ├── orders/
│   │   │   ├── Orders.jsx
│   │   │   └── Orders.css
│   │
│   │   ├── about/
│   │   │   ├── About.jsx
│   │   │   └── About.css
│   │
│   │   ├── contact/
│   │   │   ├── Contact.jsx
│   │   │   └── Contact.css
│   │
│   │   ├── not-found/
│   │   │   └── NotFound.jsx
│   │
│   │   └── admin/
│   │
│   │       ├── dashboard/
│   │       ├── products/
│   │       ├── categories/
│   │       ├── orders/
│   │       ├── customers/
│   │       ├── promos/
│   │       ├── banners/
│   │       └── reports/
│
│   ├── layouts/
│   │   ├── MainLayout.jsx
│   │   └── AdminLayout.jsx
│
│   ├── routes/
│   │   └── AppRoutes.jsx
│
│   ├── services/
│   │
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── categoryService.js
│   │   ├── cartService.js
│   │   ├── orderService.js
│   │   ├── paymentService.js
│   │   ├── bannerService.js
│   │   └── promoService.js
│
│   ├── context/
│   │
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   └── WishlistContext.jsx
│
│   ├── hooks/
│   │
│   │   ├── useAuth.js
│   │   ├── useCart.js
│   │   └── useWishlist.js
│
│   ├── utils/
│   │
│   │   ├── formatCurrency.js
│   │   ├── formatDate.js
│   │   ├── constants.js
│   │   └── validators.js
│
│   ├── App.jsx
│   ├── App.css
│   └── index.js
│
└── package.json

===================================================
BACKEND (NODE JS + EXPRESS)
===========================

backend/
│
├── src/
│
│   ├── config/
│   │
│   │   ├── database.js
│   │   ├── midtrans.js
│   │   └── multer.js
│
│   ├── controllers/
│   │
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── categoryController.js
│   │   ├── promoController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   ├── paymentController.js
│   │   ├── bannerController.js
│   │   ├── reviewController.js
│   │   └── userController.js
│
│   ├── middleware/
│   │
│   │   ├── authMiddleware.js
│   │   ├── adminMiddleware.js
│   │   ├── uploadMiddleware.js
│   │   └── errorMiddleware.js
│
│   ├── models/
│   │
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── Product.js
│   │   ├── ProductImage.js
│   │   ├── Promo.js
│   │   ├── Cart.js
│   │   ├── CartItem.js
│   │   ├── Order.js
│   │   ├── OrderItem.js
│   │   ├── Payment.js
│   │   ├── Banner.js
│   │   ├── Wishlist.js
│   │   ├── Review.js
│   │   └── ContactMessage.js
│
│   ├── routes/
│   │
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── categoryRoutes.js
│   │   ├── promoRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── paymentRoutes.js
│   │   ├── bannerRoutes.js
│   │   └── reviewRoutes.js
│
│   ├── services/
│   │
│   │   ├── authService.js
│   │   ├── paymentService.js
│   │   └── midtransService.js
│
│   ├── uploads/
│   │
│   │   ├── products/
│   │   ├── banners/
│   │   └── profiles/
│
│   ├── utils/
│   │
│   │   ├── generateToken.js
│   │   ├── response.js
│   │   └── helpers.js
│
│   ├── app.js
│   └── server.js
│
├── .env
├── .gitignore
└── package.json

===================================================
DATABASE
========

database/
│
├── schema.sql
├── seed.sql
└── erd.png

===================================================
DOCUMENTATION
=============

docs/
│
├── PRD.md
├── API_DOCUMENTATION.md
├── DATABASE.md
└── DEPLOYMENT.md

```
```
