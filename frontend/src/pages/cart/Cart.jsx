import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { formatCurrency } from '../../utils/formatCurrency';
import './Cart.css';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, cartSubtotal, cartTotal } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-page-container container">
      {/* Title */}
      <h1 className="cart-page-title">KERANJANG BELANJA</h1>

      {cartItems.length > 0 ? (
        <div className="cart-layout-grid">
          {/* Items Table */}
          <div className="cart-items-table-wrapper">
            <div className="cart-table-header">
              <span className="col-product">Produk</span>
              <span className="col-price text-center">Harga</span>
              <span className="col-qty text-center">Jumlah</span>
              <span className="col-subtotal text-center">Subtotal</span>
              <span className="col-action"></span>
            </div>

            <div className="cart-items-list-rows">
              {cartItems.map((item) => {
                const itemPrice = item.product.promo_price || item.product.price;
                return (
                  <div key={item.product.id} className="cart-item-row">
                    {/* Product Cell */}
                    <div className="col-product product-cell-info">
                      <img src={item.product.thumbnail} alt={item.product.name} />
                      <div className="product-text-details">
                        <Link to={`/product/${item.product.slug}`} className="item-name">
                          {item.product.name}
                        </Link>
                        <p className="item-color-tag">Warna: {item.product.color}</p>
                      </div>
                    </div>

                    {/* Price Cell */}
                    <div className="col-price text-center price-value-cell">
                      {formatCurrency(itemPrice)}
                    </div>

                    {/* Qty Cell */}
                    <div className="col-qty text-center qty-adjuster-cell">
                      <div className="qty-controls-small">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          -
                        </button>
                        <span className="qty-number">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Subtotal Cell */}
                    <div className="col-subtotal text-center subtotal-value-cell">
                      {formatCurrency(itemPrice * item.quantity)}
                    </div>

                    {/* Delete Cell */}
                    <div className="col-action action-delete-cell">
                      <button 
                        onClick={() => removeFromCart(item.product.id)}
                        className="delete-item-icon-btn"
                        title="Hapus item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div className="cart-table-footer-row">
              <Link to="/pria" className="continue-shop-link">
                <ArrowLeft size={16} /> Lanjutkan Belanja
              </Link>
              <button onClick={clearCart} className="clear-cart-btn">
                Bersihkan Keranjang
              </button>
            </div>
          </div>

          {/* Cart Summary Card */}
          <div className="cart-summary-card">
            <h3>RINGKASAN BELANJA</h3>
            <hr className="divider" />
            
            <div className="summary-details-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatCurrency(cartSubtotal)}</span>
              </div>
              <div className="summary-row">
                <span>Ongkos Kirim</span>
                <span className="free-shipping-text">Gratis</span>
              </div>


              <hr className="divider" />

              <div className="summary-row total-row-large">
                <span>Total Tagihan</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')} 
              className="btn-accent w-100 mt-20"
            >
              LANJUT KE CHECKOUT
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-cart-state">
          <ShoppingBag size={64} className="empty-bag-icon" />
          <h2>Keranjang Belanja Kosong</h2>
          <p>Sepertinya Anda belum menambahkan kacamata premium ke keranjang Anda.</p>
          <Link to="/pria" className="btn-primary">Mulai Belanja</Link>
        </div>
      )}
    </div>
  );
};

export default Cart;
