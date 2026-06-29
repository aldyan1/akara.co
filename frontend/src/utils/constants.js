export const MOCK_CATEGORIES = [
  { id: 1, name: 'Pria', slug: 'pria', description: 'Koleksi kacamata premium untuk pria modern.', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80' },
  { id: 2, name: 'Wanita', slug: 'wanita', description: 'Koleksi kacamata elegan untuk wanita.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80' },
  { id: 3, name: 'Unisex', slug: 'unisex', description: 'Desain kacamata minimalis cocok untuk siapa saja.', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80' },
  { id: 4, name: 'Sunglasses', slug: 'sunglasses', description: 'Perlindungan maksimal dari sinar UV dengan gaya maksimal.', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80' }
];

export const MOCK_PRODUCTS = [
  {
    id: 1,
    category_id: 1, // Pria
    name: 'Akara Classic Black',
    slug: 'akara-classic-black',
    description: 'Akara Classic Black hadir dengan desain timeless yang memadukan gaya klasik dan modern. Cocok digunakan untuk aktivitas sehari-hari maupun acara formal.',
    price: 399000,
    promo_price: 299000,
    stock: 25,
    frame_type: 'Square',
    color: 'Black',
    subcategory: 'Formal',
    colors: ['Black', 'Gold', 'Brown'],
    thumbnail: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', // Sunglasses on table
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80'
    ],
    status: 'active',
    rating: 5.0,
    reviews_count: 128,
    is_best_seller: true,
    is_new_arrival: false,
    specifications: [
      { key: 'Material Frame', value: 'Acetate Premium' },
      { key: 'Lensa', value: 'UV400 Protection' },
      { key: 'Hinges', value: 'Stainless Steel' },
      { key: 'Unisex', value: 'Ya' },
      { key: 'Berat', value: '26 Gram' }
    ]
  },
  {
    id: 2,
    category_id: 1, // Pria
    name: 'Akara Elite Gold',
    slug: 'akara-elite-gold',
    description: 'Kacamata dengan frame metal berwarna emas premium yang memberikan impresi mewah dan berkelas pada penampilan Anda.',
    price: 349000,
    promo_price: null,
    stock: 12,
    frame_type: 'Aviator',
    color: 'Gold',
    subcategory: 'Formal',
    colors: ['Gold', 'Silver'],
    thumbnail: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=600&q=80'
    ],
    status: 'active',
    rating: 4.8,
    reviews_count: 96,
    is_best_seller: true,
    is_new_arrival: false,
    specifications: [
      { key: 'Material Frame', value: 'Titanium Metal' },
      { key: 'Lensa', value: 'Polarized UV400' },
      { key: 'Berat', value: '22 Gram' }
    ]
  },
  {
    id: 3,
    category_id: 2, // Wanita
    name: 'Akara Urban Grey',
    slug: 'akara-urban-grey',
    description: 'Desain minimalis modern dengan warna abu-abu transparan yang anggun. Sangat ringan dan nyaman digunakan seharian.',
    price: 279000,
    promo_price: null,
    stock: 18,
    frame_type: 'Round',
    color: 'Grey',
    subcategory: 'Casual',
    colors: ['Grey', 'Clear'],
    thumbnail: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&q=80'
    ],
    status: 'active',
    rating: 4.7,
    reviews_count: 74,
    is_best_seller: true,
    is_new_arrival: false,
    specifications: [
      { key: 'Material Frame', value: 'TR90 (Flexible)' },
      { key: 'Lensa', value: 'Anti-Blue Light' },
      { key: 'Berat', value: '18 Gram' }
    ]
  },
  {
    id: 4,
    category_id: 2, // Wanita
    name: 'Akara Titan Brown',
    slug: 'akara-titan-brown',
    description: 'Bingkai kacamata tebal berwarna cokelat tortoise klasik yang memikat. Sentuhan retro-modern yang menyempurnakan outfit Anda.',
    price: 319000,
    promo_price: null,
    stock: 8,
    frame_type: 'Rectangle',
    color: 'Brown',
    subcategory: 'Vintage',
    colors: ['Brown', 'Black'],
    thumbnail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&q=80'
    ],
    status: 'active',
    rating: 4.9,
    reviews_count: 84,
    is_best_seller: true,
    is_new_arrival: false,
    specifications: [
      { key: 'Material Frame', value: 'Acetate Premium' },
      { key: 'Lensa', value: 'UV400 Protection' },
      { key: 'Berat', value: '25 Gram' }
    ]
  },
  {
    id: 5,
    category_id: 3, // Unisex
    name: 'Akara Vision Clear',
    slug: 'akara-vision-clear',
    description: 'Frame transparan dengan lensa anti radiasi sinar biru (gadget/laptop). Pilihan cerdas untuk pekerja kreatif dan profesional.',
    price: 299000,
    promo_price: null,
    stock: 30,
    frame_type: 'Square',
    color: 'Clear',
    subcategory: 'Blue Light',
    colors: ['Clear'],
    thumbnail: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=600&q=80'
    ],
    status: 'active',
    rating: 4.6,
    reviews_count: 58,
    is_best_seller: true,
    is_new_arrival: false,
    specifications: [
      { key: 'Material Frame', value: 'TR90 (Flexible)' },
      { key: 'Lensa', value: 'Bluelight Shield' },
      { key: 'Berat', value: '17 Gram' }
    ]
  },
  {
    id: 6,
    category_id: 3, // Unisex
    name: 'Akara Nordic Silver',
    slug: 'akara-nordic-silver',
    description: 'Desain minimalis ala Skandinavia dengan frame metal perak ringan. Memberikan tampilan yang bersih, modern, dan profesional.',
    price: 329000,
    promo_price: null,
    stock: 15,
    frame_type: 'Round',
    color: 'Silver',
    subcategory: 'Casual',
    colors: ['Silver', 'Gold'],
    thumbnail: 'https://images.unsplash.com/photo-1533976861246-3b4a5d997e5a?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1533976861246-3b4a5d997e5a?w=600&q=80'
    ],
    status: 'active',
    rating: 4.8,
    reviews_count: 67,
    is_best_seller: false,
    is_new_arrival: true,
    specifications: [
      { key: 'Material Frame', value: 'Beta Titanium' },
      { key: 'Lensa', value: 'UV400 Anti Reflection' },
      { key: 'Berat', value: '16 Gram' }
    ]
  },
  {
    id: 7,
    category_id: 1, // Pria
    name: 'Akara Minimalist Black',
    slug: 'akara-minimalist-black',
    description: 'Kacamata super ramping dengan berat sangat ringan. Dirancang khusus untuk kenyamanan maksimal tanpa mengurangi estetika elegan.',
    price: 249000,
    promo_price: null,
    stock: 20,
    frame_type: 'Rectangle',
    color: 'Black',
    subcategory: 'Casual',
    colors: ['Black'],
    thumbnail: 'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80'
    ],
    status: 'active',
    rating: 4.5,
    reviews_count: 41,
    is_best_seller: false,
    is_new_arrival: true,
    specifications: [
      { key: 'Material Frame', value: 'TR90 Ultra Light' },
      { key: 'Lensa', value: 'Anti-Scratch Coating' },
      { key: 'Berat', value: '14 Gram' }
    ]
  },
  {
    id: 8,
    category_id: 1, // Pria
    name: 'Akara Sport Black',
    slug: 'akara-sport-black',
    description: 'Didukung grip hidung karet anti slip, kacamata ini cocok untuk olahraga, berkendara, dan aktivitas outdoor ekstrem lainnya.',
    price: 299000,
    promo_price: null,
    stock: 14,
    frame_type: 'Aviator',
    color: 'Black',
    subcategory: 'Sport',
    colors: ['Black', 'Grey'],
    thumbnail: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80'
    ],
    status: 'active',
    rating: 4.7,
    reviews_count: 53,
    is_best_seller: false,
    is_new_arrival: true,
    specifications: [
      { key: 'Material Frame', value: 'Polycarbonate Elastic' },
      { key: 'Lensa', value: 'Polarized Anti-Glare' },
      { key: 'Berat', value: '28 Gram' }
    ]
  }
];

export const MOCK_REVIEWS = [
  { id: 1, name: 'Siti Rahma', rating: 5, comment: 'Kacamatanya keren banget, pas di wajah dan kerasa premium. Pengiriman juga cepat sekali!', date: '2026-06-20' },
  { id: 2, name: 'Doni Kusuma', rating: 5, comment: 'Sangat recommended. Lensanya jernih banget, frame terasa kokoh.', date: '2026-06-18' },
  { id: 3, name: 'Rian Hidayat', rating: 4, comment: 'Bahannya bagus, tapi ukuran agak kekecilan sedikit di kepala saya. Overall memuaskan.', date: '2026-06-15' }
];

export const MOCK_PROMO = [
  { id: 1, title: 'Diskon Akhir Tahun 50%', discount_percent: 50, start_date: '2026-06-01', end_date: '2026-07-31', status: 'active' }
];

export const MOCK_BANNERS = [
  {
    id: 1,
    title: 'SEE THE WORLD IN STYLE',
    subtitle: 'Koleksi kacamata premium untuk gaya modern Anda.',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80', // Beautiful models in sunglasses
    button_text: 'SHOP PRIA',
    button_link: '/pria'
  },
  {
    id: 2,
    title: 'NEW SUNGLASSES OUT NOW',
    subtitle: 'Proteksi UV optimal dengan desain yang tak lekang oleh waktu.',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=1600&q=80',
    button_text: 'SHOP WANITA',
    button_link: '/wanita'
  }
];
