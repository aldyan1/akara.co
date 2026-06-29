import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { useWishlist } from '../../hooks/useWishlist';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);

  const discountPercent = product.promo_price
    ? Math.round(((product.price - product.promo_price) / product.price) * 100)
    : 0;

  const displayPrice = product.promo_price || product.price;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} className="star-filled" fill="#C8A97E" color="#C8A97E" />);
      } else {
        stars.push(<Star key={i} size={14} className="star-empty" color="#D5CDC4" />);
      }
    }
    return stars;
  };

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <div className="product-card-container">
      <Link to={`/product/${product.slug}`} className="product-card-link">
        {/* Thumbnail Area */}
        <div className="product-thumbnail-wrapper">
          {/* Badge */}
          {product.is_best_seller && (
            <span className="product-badge badge-best-seller">BEST SELLER</span>
          )}
          {discountPercent > 0 && (
            <span className="product-badge badge-discount">-{discountPercent}%</span>
          )}

          {/* Wishlist Button */}
          <button 
            type="button" 
            className={`wishlist-card-btn ${isWishlisted ? 'active' : ''}`}
            onClick={handleWishlistToggle}
            title={isWishlisted ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
          >
            <Heart size={18} fill={isWishlisted ? '#C25B5B' : 'transparent'} color={isWishlisted ? '#C25B5B' : '#1A1A1A'} />
          </button>

          <img
  src={product.thumbnail || 'https://via.placeholder.com/300?text=No+Image'}
  alt={product.name}
  className="product-thumbnail-img"
  loading="lazy"
/>
        </div>

        {/* Product Details Area */}
        <div className="product-card-info">
          <h3 className="product-card-title">{product.name}</h3>
          
          <div className="product-card-price-row">
            <span className="product-current-price">
              {formatCurrency(displayPrice)}
            </span>
            {product.promo_price && (
              <span className="product-old-price">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <div className="product-card-rating">
            <div className="stars-row">
              {renderStars(product.rating)}
            </div>
            <span className="reviews-count">({product.reviews_count})</span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
