import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingCart, Truck, ShieldCheck, Award, Plus, Minus, Trash2 } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '../../utils/constants';
import { productService } from '../../services/productService';
import { reviewService } from '../../services/reviewService';
import { formatCurrency } from '../../utils/formatCurrency';
import { useCart } from '../../hooks/useCart';
import { useWishlist } from '../../hooks/useWishlist';
import { useAuth } from '../../hooks/useAuth';
import './ProductDetail.css';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const { addToCart, cartItems, updateQuantity, removeFromCart, cartSubtotal, cartTotal } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('deskripsi');

  const [reviews, setReviews] = useState([]);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState('');

  useEffect(() => {
    const loadProductAndReviews = async () => {
      try {
        const prod = await productService.getBySlug(slug);
        setProduct(prod);
        setActiveImage(prod.images[0] || prod.thumbnail);
        setSelectedColor(prod.colors ? prod.colors[0] : prod.color);
        
        // Load reviews from DB
        const reviewsData = await reviewService.getProductReviews(prod.id);
        setReviews(reviewsData);
      } catch (error) {
        console.warn('API error loading product detail, using mock fallback:', error.message);
        const mockProd = MOCK_PRODUCTS.find(p => p.slug === slug);
        if (mockProd) {
          setProduct(mockProd);
          setActiveImage(mockProd.images[0] || mockProd.thumbnail);
          setSelectedColor(mockProd.colors ? mockProd.colors[0] : mockProd.color);
          setReviews(MOCK_REVIEWS.filter(r => r.product_id === mockProd.id || mockProd.id === 1));
        }
      } finally {
        setLoading(false);
      }
    };
    loadProductAndReviews();
  }, [slug]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    
    setReviewSubmitting(true);
    setReviewError('');
    try {
      await reviewService.createReview(product.id, {
        rating: reviewRating,
        comment: reviewComment.trim()
      });
      
      // Reset form
      setReviewComment('');
      setReviewRating(5);
      
      // Reload product info (to update average rating & count)
      const updatedProduct = await productService.getBySlug(slug);
      setProduct(updatedProduct);
      
      // Reload reviews
      const updatedReviews = await reviewService.getProductReviews(product.id);
      setReviews(updatedReviews);
    } catch (error) {
      console.error('Failed to submit review:', error);
      setReviewError(error.response?.data?.message || 'Gagal mengirimkan ulasan.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading-spinner-container container">Memuat Detail Produk...</div>;
  }

  if (!product) {
    return (
      <div className="container product-not-found">
        <h2>Produk Tidak Ditemukan</h2>
        <p>Maaf, kacamata yang Anda cari tidak tersedia atau telah dihapus.</p>
        <Link to="/" className="btn-primary">Kembali ke Beranda</Link>
      </div>
    );
  }

  const discountPercent = product.promo_price
    ? Math.round(((product.price - product.promo_price) / product.price) * 100)
    : 0;

  const displayPrice = product.promo_price || product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    const success = addToCart(product, quantity);
    if (success) {
      navigate('/checkout');
    }
  };

  const isWishlisted = isInWishlist(product.id);

  return (
    <div className="product-detail-page container">
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <Link to="/">Beranda</Link> &gt;{' '}
        <Link to={product.category_id === 1 ? '/pria' : product.category_id === 2 ? '/wanita' : '/unisex'}>
          {product.category_id === 1 ? 'Pria' : product.category_id === 2 ? 'Wanita' : 'Unisex'}
        </Link>{' '}
        &gt; <span>{product.name}</span>
      </div>

      <div className="product-main-layout">
        {/* Left Side: Product Gallery & Info Details */}
        <div className="product-details-content-column">
          <div className="product-gallery-info-row">
            {/* Gallery (Thumbnails + Large Image) */}
            <div className="product-gallery-section">
              <div className="thumbnails-vertical-list">
                {product.images.map((img, i) => (
                  <div 
                    key={i} 
                    className={`thumbnail-item-box ${activeImage === img ? 'active' : ''}`}
                    onClick={() => setActiveImage(img)}
                  >
                    <img src={img} alt={`${product.name} view ${i + 1}`} />
                  </div>
                ))}
              </div>
              <div className="large-image-viewer">
                <img src={activeImage} alt={product.name} />
              </div>
            </div>

            {/* Buying Info */}
            <div className="product-buying-details">
              <h1 className="product-detail-title">{product.name}</h1>
              
              {/* Rating */}
              <div className="product-detail-rating">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      fill={i < Math.floor(product.rating) ? '#C8A97E' : 'transparent'} 
                      color={i < Math.floor(product.rating) ? '#C8A97E' : '#D5CDC4'} 
                    />
                  ))}
                </div>
                <span className="reviews-text">({product.reviews_count} ulasan)</span>
              </div>

              {/* Price */}
              <div className="product-detail-price-box">
                <span className="current-price">{formatCurrency(displayPrice)}</span>
                {product.promo_price && (
                  <>
                    <span className="old-price">{formatCurrency(product.price)}</span>
                    <span className="discount-badge-percent">-{discountPercent}%</span>
                  </>
                )}
              </div>

              {/* Short Desc */}
              <p className="product-detail-short-desc">{product.description}</p>

              {/* Color Selector */}
              {product.colors && (
                <div className="detail-option-group">
                  <h4>Warna: <span className="option-selected-label">{selectedColor}</span></h4>
                  <div className="color-circles-row">
                    {product.colors.map(col => (
                      <button
                        key={col}
                        type="button"
                        className={`color-selector-circle circle-${col.toLowerCase()} ${selectedColor === col ? 'active' : ''}`}
                        onClick={() => setSelectedColor(col)}
                        title={col}
                      ></button>
                    ))}
                  </div>
                </div>
              )}

              {/* Stock Status */}
              <div className="detail-option-group">
                <div className="stock-info-label">
                  <h4>Stok:</h4>
                  <span className={product.stock > 0 ? 'stock-available' : 'stock-out'}>
                    {product.stock > 0 ? 'Tersedia' : 'Habis'}
                  </span>
                </div>
              </div>

              {/* Quantity Counter */}
              <div className="detail-option-group">
                <h4>Jumlah:</h4>
                <div className="quantity-adjuster-box">
                  <button 
                    type="button" 
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="quantity-value">{quantity}</span>
                  <button 
                    type="button" 
                    onClick={() => setQuantity(prev => prev + 1)}
                    disabled={quantity >= product.stock}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Main Actions */}
              <div className="product-detail-action-buttons">
                <button 
                  onClick={handleAddToCart} 
                  className="btn-secondary flex-1"
                  disabled={product.stock <= 0}
                >
                  <ShoppingCart size={18} /> TAMBAH KE KERANJANG
                </button>
                <button 
                  onClick={handleBuyNow} 
                  className="btn-accent flex-1"
                  disabled={product.stock <= 0}
                >
                  BELI SEKARANG
                </button>
                <button 
                  onClick={() => toggleWishlist(product)} 
                  className={`btn-wishlist-action ${isWishlisted ? 'active' : ''}`}
                  title="Tambah ke Wishlist"
                >
                  <Heart size={20} fill={isWishlisted ? '#C25B5B' : 'transparent'} color={isWishlisted ? '#C25B5B' : '#1A1A1A'} />
                </button>
              </div>

              {/* Mini trust features */}
              <div className="detail-trust-badges">
                <div className="trust-badge-item">
                  <Truck size={16} /> <span>Gratis Ongkir Seluruh Indonesia</span>
                </div>
                <div className="trust-badge-item">
                  <ShieldCheck size={16} /> <span>Garansi 30 Hari Uang Kembali</span>
                </div>
                <div className="trust-badge-item">
                  <Award size={16} /> <span>100% Original Produk Berkualitas</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Information Tabs */}
          <div className="product-tabs-section">
            <div className="tabs-header-row">
              <button 
                className={`tab-title-btn ${activeTab === 'deskripsi' ? 'active' : ''}`}
                onClick={() => setActiveTab('deskripsi')}
              >
                DESKRIPSI
              </button>
              <button 
                className={`tab-title-btn ${activeTab === 'spesifikasi' ? 'active' : ''}`}
                onClick={() => setActiveTab('spesifikasi')}
              >
                SPESIFIKASI
              </button>
              <button 
                className={`tab-title-btn ${activeTab === 'ulasan' ? 'active' : ''}`}
                onClick={() => setActiveTab('ulasan')}
              >
                ULASAN ({product.reviews_count})
              </button>
            </div>

            <div className="tab-content-panel">
              {activeTab === 'deskripsi' && (
                <div className="tab-pane-content">
                  <p>{product.description}</p>
                  <br />
                  <p>Dirancang menggunakan bahan berkualitas tinggi yang tahan lama dan ringan, kacamata ini memberikan kenyamanan maksimal bagi penggunanya. Lensa kacamata ini sudah dilengkapi perlindungan UV400 untuk menjaga mata Anda dari radiasi sinar ultraviolet matahari.</p>
                </div>
              )}

              {activeTab === 'spesifikasi' && (
                <div className="tab-pane-content">
                  <table className="specification-table">
                    <tbody>
                      {product.specifications ? (
                        product.specifications.map((spec, idx) => (
                          <tr key={idx}>
                            <td className="spec-key">{spec.key}</td>
                            <td className="spec-val">{spec.value}</td>
                          </tr>
                        ))
                      ) : (
                        <>
                          <tr>
                            <td className="spec-key">Material Frame</td>
                            <td>Acetate Premium</td>
                          </tr>
                          <tr>
                            <td className="spec-key">Lensa</td>
                            <td>UV400 Protection</td>
                          </tr>
                          <tr>
                            <td className="spec-key">Berat</td>
                            <td>25 Gram</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'ulasan' && (
                <div className="tab-pane-content ulasan-list-pane">
                  {/* Reviews List */}
                  <div className="reviews-list-container">
                    {reviews.length > 0 ? (
                      reviews.map(rev => {
                        const formattedDate = rev.createdAt 
                          ? new Date(rev.createdAt).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })
                          : rev.date || 'Baru-baru ini';
                        return (
                          <div key={rev.id} className="review-comment-card">
                            <div className="review-comment-header">
                              <span className="comment-author-name">{rev.name}</span>
                              <span className="comment-date">{formattedDate}</span>
                            </div>
                            <div className="comment-stars-row">
                              {[...Array(5)].map((_, idx) => (
                                <Star 
                                  key={idx} 
                                  size={12} 
                                  fill={idx < rev.rating ? '#C8A97E' : 'transparent'} 
                                  color={idx < rev.rating ? '#C8A97E' : '#D5CDC4'} 
                                />
                              ))}
                            </div>
                            <p className="comment-comment-body">"{rev.comment}"</p>
                          </div>
                        );
                      })
                    ) : (
                      <p className="no-reviews-msg">Belum ada ulasan untuk produk ini. Jadilah yang pertama memberikan ulasan!</p>
                    )}
                  </div>

                  {/* Add Review Form */}
                  <div className="add-review-section">
                    <h3>Tulis Ulasan</h3>
                    {user ? (
                      <form onSubmit={handleReviewSubmit} className="add-review-form">
                        <div className="review-form-group">
                          <label>Rating Anda:</label>
                          <div className="stars-input-row">
                            {[...Array(5)].map((_, idx) => {
                              const starValue = idx + 1;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  className="star-input-btn"
                                  onClick={() => setReviewRating(starValue)}
                                  title={`${starValue} Bintang`}
                                >
                                  <Star 
                                    size={24} 
                                    fill={starValue <= reviewRating ? '#C8A97E' : 'transparent'} 
                                    color={starValue <= reviewRating ? '#C8A97E' : '#D5CDC4'} 
                                  />
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="review-form-group">
                          <label htmlFor="review-comment">Ulasan Anda:</label>
                          <textarea
                            id="review-comment"
                            rows="4"
                            placeholder="Tulis pendapat Anda mengenai produk ini..."
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            required
                          ></textarea>
                        </div>

                        {reviewError && <p className="review-error-msg">{reviewError}</p>}

                        <button 
                          type="submit" 
                          className="btn-accent submit-review-btn" 
                          disabled={reviewSubmitting}
                        >
                          {reviewSubmitting ? 'Mengirim...' : 'Kirim Ulasan'}
                        </button>
                      </form>
                    ) : (
                      <div className="login-to-review-box">
                        <p>Silakan masuk (login) terlebih dahulu untuk memberikan ulasan pada produk ini.</p>
                        <Link to="/login" className="btn-secondary mt-2">Masuk ke Akun</Link>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: Side Shopping Cart (KERANJANG BELANJA panel) */}
        <aside className="product-side-cart-panel">
          <h3 className="side-cart-title">KERANJANG BELANJA</h3>
          
          {cartItems.length > 0 ? (
            <>
              <div className="side-cart-items-list">
                {cartItems.map((item) => {
                  const itemPrice = item.product.promo_price || item.product.price;
                  return (
                    <div key={item.product.id} className="side-cart-item-card">
                      <img 
                        src={item.product.thumbnail} 
                        alt={item.product.name} 
                        className="side-cart-item-thumb" 
                      />
                      <div className="side-cart-item-details">
                        <h4 className="item-name">{item.product.name}</h4>
                        <p className="item-price-qty">
                          {item.quantity} x {formatCurrency(itemPrice)}
                        </p>
                        
                        <div className="side-cart-qty-controls">
                          <button 
                            type="button" 
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="qty-btn"
                          >
                            -
                          </button>
                          <span className="qty-val">{item.quantity}</span>
                          <button 
                            type="button" 
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="qty-btn"
                          >
                            +
                          </button>
                          
                          <button 
                            type="button" 
                            onClick={() => removeFromCart(item.product.id)}
                            className="delete-item-btn"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="side-cart-summary">
                <div className="summary-row">
                  <span>Subtotal ({cartItems.reduce((a, b) => a + b.quantity, 0)} item)</span>
                  <span>{formatCurrency(cartSubtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Ongkos Kirim</span>
                  <span className="free-shipping-text">Gratis</span>
                </div>
                <hr className="summary-divider" />
                <div className="summary-row total-row">
                  <span>Total</span>
                  <span>{formatCurrency(cartTotal)}</span>
                </div>

                <Link to="/checkout" className="btn-primary w-100 mt-20 text-center">
                  CHECKOUT
                </Link>
              </div>
            </>
          ) : (
            <div className="side-cart-empty">
              <ShoppingCart size={40} className="empty-cart-icon" />
              <p>Keranjang belanja Anda masih kosong.</p>
              <Link to="/pria" className="btn-secondary w-100 mt-20 text-center">
                Mulai Belanja
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default ProductDetail;
