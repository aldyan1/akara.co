import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Award, Truck, ShieldCheck, Headphones, Lock } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BANNERS } from '../../utils/constants';
import { productService } from '../../services/productService';
import { categoryService } from '../../services/categoryService';
import { bannerService } from '../../services/bannerService';
import { promoService } from '../../services/promoService';
import ProductCard from '../../components/product-card/ProductCard';
import CategoryCard from '../../components/category-card/CategoryCard';
import './Home.css';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [banners, setBanners] = useState([]);
  const [activePromo, setActivePromo] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Load home page dynamic data
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [prodData, catData, bannerData, promoData] = await Promise.all([
          productService.getAll({ status: 'active' }),
          categoryService.getAll(),
          bannerService.getAll(),
          promoService.getAll().catch(() => [])
        ]);
        setProducts(prodData);
        setCategories(catData.length > 0 ? catData : MOCK_CATEGORIES);
        setBanners(bannerData.length > 0 ? bannerData : MOCK_BANNERS);
        
        const active = (promoData || []).find((p) => p.status === 'active');
        setActivePromo(active || null);
      } catch (error) {
        console.warn('API error, falling back to mock data:', error.message);
        setProducts(MOCK_PRODUCTS);
        setCategories(MOCK_CATEGORIES);
        setBanners(MOCK_BANNERS);
        setActivePromo(null);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  // Show top 5 best sellers sorted by sales_count (descending)
const bestSellers = [...products]
  .sort((a, b) => (b.sales_count || 0) - (a.sales_count || 0))
  .slice(0, 5);
// Show 5 newest arrivals (most recent products)
const newArrivals = products.slice().reverse().slice(0, 5);

  // Auto-play hero banner slider
  useEffect(() => {
    if (banners.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [banners]);

  const nextSlide = () => {
    if (banners.length === 0) return;
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    if (banners.length === 0) return;
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  if (loading) {
    return <div className="loading-spinner-container">Loading Akara Eyewear...</div>;
  }

  return (
    <div className="homepage-container">
      {/* Hero Section */}
      <section className="hero-section container">
        <div className="hero-slider-wrapper">
          {banners.map((banner, index) => (
            <div 
              key={banner.id || index} 
              className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${banner.image})` }}
            >
              <div className="hero-slide-overlay"></div>
              <div className="container hero-slide-content">
                <div className="hero-text-box">
                  <span className="hero-brand-tag">AKARA.CO EYEWEAR</span>
                  <h1 className="hero-title">{banner.title}</h1>
                  <p className="hero-subtitle">{banner.subtitle}</p>
                  
                  <div className="hero-button-row">
                    <button onClick={() => navigate(banner.button_link || '/pria')} className="btn-primary">
                      {banner.button_text || 'SHOP NOW'} <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {banners.length > 1 && (
            <>
              <button className="slider-nav-btn prev-btn" onClick={prevSlide}>
                <ChevronLeft size={24} />
              </button>
              <button className="slider-nav-btn next-btn" onClick={nextSlide}>
                <ChevronRight size={24} />
              </button>
            </>
          )}

          {/* Slide dots */}
          <div className="slider-dots">
            {banners.map((_, index) => (
              <span 
                key={index} 
                className={`dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Benefits Bar */}
      <section className="hero-benefits-bar container">
        <div className="benefits-bar-card">
          <div className="benefits-bar-item">
            <Award size={24} className="benefit-icon-gold" />
            <div className="benefit-bar-text">
              <h4>100% Original</h4>
              <p>Produk Berkualitas</p>
            </div>
          </div>
          <div className="benefits-bar-item">
            <Truck size={24} className="benefit-icon-gold" />
            <div className="benefit-bar-text">
              <h4>Gratis Ongkir</h4>
              <p>Seluruh Indonesia</p>
            </div>
          </div>
          <div className="benefits-bar-item">
            <ShieldCheck size={24} className="benefit-icon-gold" />
            <div className="benefit-bar-text">
              <h4>Garansi 30 Hari</h4>
              <p>Uang Kembali</p>
            </div>
          </div>
          <div className="benefits-bar-item">
            <Lock size={24} className="benefit-icon-gold" />
            <div className="benefit-bar-text">
              <h4>Pembayaran Aman</h4>
              <p>100% Terpercaya</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Card Collections */}
      <section className="categories-grid-section container">
        <div className="categories-cards-grid">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Best Seller Section */}
      <section className="product-list-section container">
        <div className="section-header">
          <h2>BEST SELLER</h2>
          <button onClick={() => navigate('/promo')} className="view-all-link">
            Lihat Semua <ArrowRight size={14} />
          </button>
        </div>
        <div className="products-carousel-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Special Offer Promo Banner */}
      <section className="special-offer-section container">
        <div className="offer-banner-wrapper">
          <div className="offer-text-content">
            <span className="offer-tag">SPECIAL OFFER</span>
            <h2 className="offer-title">
              {activePromo ? activePromo.title.toUpperCase() : "DISKON HINGGA 50%"}
            </h2>
            <p className="offer-desc">
              {activePromo 
                ? (activePromo.description || `Dapatkan diskon sebesar ${activePromo.discount_percent}% untuk seluruh koleksi pilihan kami.`)
                : "Untuk semua koleksi kacamata terpilih. Temukan kenyamanan dan perlindungan optimal dengan harga spesial."}
            </p>
            <button onClick={() => navigate('/promo')} className="btn-primary">
              BELANJA SEKARANG <ArrowRight size={16} />
            </button>
          </div>
          <div className="offer-image-side">
            <img 
              src={activePromo?.image || "https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&q=80"} 
              alt={activePromo?.title || "Special Offer Eyewear"} 
              className="offer-promo-img"
            />
          </div>
        </div>
      </section>

      {/* New Arrival Section */}
      <section className="product-list-section container">
        <div className="section-header">
          <h2>NEW ARRIVAL</h2>
          <button onClick={() => navigate('/pria')} className="view-all-link">
            Lihat Semua <ArrowRight size={14} />
          </button>
        </div>
        <div className="products-carousel-grid">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
