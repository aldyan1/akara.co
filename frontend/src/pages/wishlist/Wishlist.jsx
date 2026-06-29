import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';
import ProductCard from '../../components/product-card/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  return (
    <div className="wishlist-page-container container">
      {/* Title */}
      <h1 className="wishlist-page-title">WISHLIST SAYA</h1>

      {wishlistItems.length > 0 ? (
        <div className="wishlist-products-grid">
          {wishlistItems.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="empty-wishlist-state">
          <Heart size={64} className="empty-heart-icon" />
          <h2>Wishlist Anda Kosong</h2>
          <p>Anda belum menandai kacamata favorit Anda. Jelajahi katalog dan klik ikon hati pada produk yang Anda sukai.</p>
          <Link to="/pria" className="btn-primary">Jelajahi Produk</Link>
        </div>
      )}
    </div>
  );
};

export default Wishlist;
