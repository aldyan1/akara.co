import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { MOCK_PRODUCTS } from '../../utils/constants';
import { productService } from '../../services/productService';
import ProductCard from '../../components/product-card/ProductCard';
import './Pria.css';

const Pria = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('search') || '';

  // Data states
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [selectedSubcategories, setSelectedSubcategories] = useState([]);
  const [selectedFrames, setSelectedFrames] = useState([]);
  const [priceRange, setPriceRange] = useState(1000000);
  const [sortBy, setSortBy] = useState('terbaru');
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Dynamic counts for sidebar based on loaded products for Pria (Category 1 and Unisex Category 3)
  const baseProducts = products.filter(p => p.category_id === 1 || p.category_id === 3);

  const subcategoryCounts = {
    Casual: baseProducts.filter(p => p.subcategory === 'Casual').length,
    Formal: baseProducts.filter(p => p.subcategory === 'Formal').length,
    Sport: baseProducts.filter(p => p.subcategory === 'Sport').length,
    Vintage: baseProducts.filter(p => p.subcategory === 'Vintage').length,
    'Blue Light': baseProducts.filter(p => p.subcategory === 'Blue Light').length
  };

  const frameCounts = {
    Square: baseProducts.filter(p => p.frame_type === 'Square').length,
    Round: baseProducts.filter(p => p.frame_type === 'Round').length,
    Rectangle: baseProducts.filter(p => p.frame_type === 'Rectangle').length,
    Aviator: baseProducts.filter(p => p.frame_type === 'Aviator').length
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const prodData = await productService.getAll({ status: 'active' });
        setProducts(prodData);
      } catch (error) {
        console.warn('API error, falling back to mock products:', error.message);
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (products.length === 0) return;
    
    // Filter products: show Category 1 (Pria) and 3 (Unisex)
    let result = products.filter(p => p.category_id === 1 || p.category_id === 3);

    // Apply search filter if any
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply Subcategory filter
    if (selectedSubcategories.length > 0) {
      result = result.filter(p => selectedSubcategories.includes(p.subcategory));
    }

    // Apply Frame filter
    if (selectedFrames.length > 0) {
      result = result.filter(p => selectedFrames.includes(p.frame_type));
    }

    // Apply Price filter
    result = result.filter(p => {
      const price = p.promo_price || p.price;
      return price <= priceRange;
    });

    // Apply sorting
    if (sortBy === 'terbaru') {
      result.sort((a, b) => b.id - a.id);
    } else if (sortBy === 'terlaris') {
      result.sort((a, b) => (b.reviews_count || 0) - (a.reviews_count || 0));
    } else if (sortBy === 'harga-rendah') {
      result.sort((a, b) => (a.promo_price || a.price) - (b.promo_price || b.price));
    } else if (sortBy === 'harga-tinggi') {
      result.sort((a, b) => (b.promo_price || b.price) - (a.promo_price || a.price));
    }

    setFilteredProducts(result);
  }, [products, selectedSubcategories, selectedFrames, priceRange, sortBy, searchQuery]);

  const handleSubcategoryChange = (sub) => {
    setSelectedSubcategories(prev => 
      prev.includes(sub) ? prev.filter(item => item !== sub) : [...prev, sub]
    );
  };

  const handleFrameChange = (frame) => {
    setSelectedFrames(prev => 
      prev.includes(frame) ? prev.filter(item => item !== frame) : [...prev, frame]
    );
  };

  const handleResetFilters = () => {
    setSelectedSubcategories([]);
    setSelectedFrames([]);
    setPriceRange(1000000);
    setSortBy('terbaru');
  };

  return (
    <div className="category-page-container container">
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <Link to="/">Beranda</Link> &gt; <span>Pria</span>
      </div>

      {/* Main Grid Header */}
      <div className="category-page-header">
        <h1 className="category-page-title">KACAMATA PRIA</h1>
        <div className="sort-wrapper">
          <label htmlFor="sort-select">Urutkan:</label>
          <div className="select-custom-wrapper">
            <select 
              id="sort-select"
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="terbaru">Terbaru</option>
              <option value="terlaris">Terlaris</option>
              <option value="harga-rendah">Harga Terendah</option>
              <option value="harga-tinggi">Harga Tertinggi</option>
            </select>
            <ChevronDown size={14} className="select-arrow" />
          </div>
        </div>
      </div>

      {/* Main Grid Body */}
      <div className="category-content-layout">
        {/* Sidebar Filter */}
        <aside className="filter-sidebar">
          <div className="sidebar-filter-header">
            <h3>FILTER</h3>
            <button className="reset-filter-btn" onClick={handleResetFilters}>Reset</button>
          </div>

          {/* Subcategories (Casual, Formal, etc.) */}
          <div className="filter-group">
            <h4>Kategori</h4>
            <div className="checkbox-list">
              {Object.keys(subcategoryCounts).map(sub => (
                <label key={sub} className="checkbox-item">
                  <input 
                    type="checkbox"
                    checked={selectedSubcategories.includes(sub)}
                    onChange={() => handleSubcategoryChange(sub)}
                  />
                  <span className="checkbox-label">{sub}</span>
                  <span className="checkbox-count">({subcategoryCounts[sub]})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Frame Type (Square, Round, etc.) */}
          <div className="filter-group">
            <h4>Bentuk Frame</h4>
            <div className="checkbox-list">
              {Object.keys(frameCounts).map(frame => (
                <label key={frame} className="checkbox-item">
                  <input 
                    type="checkbox"
                    checked={selectedFrames.includes(frame)}
                    onChange={() => handleFrameChange(frame)}
                  />
                  <span className="checkbox-label">{frame}</span>
                  <span className="checkbox-count">({frameCounts[frame]})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <h4>Harga</h4>
            <div className="price-slider-wrapper">
              <input 
                type="range" 
                min="0" 
                max="1000000" 
                step="50000"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="price-range-slider"
              />
              <div className="price-range-label">
                <span>Rp0</span>
                <span>Rp {priceRange.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>

          <button className="btn-primary w-100 mt-20" onClick={() => {}}>
            TERAPKAN FILTER
          </button>
        </aside>

        {/* Product Grid Area */}
        <section className="category-product-grid-wrapper">
          {searchQuery && (
            <div className="search-result-info">
              Menampilkan hasil pencarian untuk: "<strong>{searchQuery}</strong>" 
              <span className="product-count-badge">{filteredProducts.length} produk ditemukan</span>
            </div>
          )}
          
          {filteredProducts.length > 0 ? (
            <div className="category-products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-category-products">
              <p>Tidak ada produk yang cocok dengan filter atau kata kunci Anda.</p>
              <button onClick={handleResetFilters} className="btn-secondary">Hapus Filter</button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Pria;
