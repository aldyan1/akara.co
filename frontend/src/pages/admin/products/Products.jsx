import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { MOCK_PRODUCTS } from '../../../utils/constants';
import { productService } from '../../../services/productService';
import { categoryService } from '../../../services/categoryService';
import { formatCurrency } from '../../../utils/formatCurrency';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentProduct, setCurrentProduct] = useState(null);
  const [discountPercent, setDiscountPercent] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category_id: 1,
    subcategory: 'Casual',
    price: '',
    promo_price: '',
    stock: '',
    description: '',
    frame_type: 'Square',
    color: 'Black',
    thumbnail: '',
    images: []
  });

  const loadProducts = async () => {
    try {
      const [productData, categoryData] = await Promise.all([
        productService.getAll(),
        categoryService.getAll()
      ]);
      setProducts(productData);
      setCategories(categoryData);
    } catch (error) {
      console.warn('API error loading products, using fallback:', error.message);
      setProducts(MOCK_PRODUCTS);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleOpenModal = (type, prod = null) => {
    setModalType(type);
    if (type === 'edit' && prod) {
      setCurrentProduct(prod);
      const calculatedDiscount = prod.price && prod.promo_price 
        ? Math.round(((Number(prod.price) - Number(prod.promo_price)) / Number(prod.price)) * 100) 
        : '';
      setDiscountPercent(calculatedDiscount);
      setFormData({
        name: prod.name,
        category_id: prod.category_id || 1,
        subcategory: prod.subcategory || 'Casual',
        price: prod.price,
        promo_price: prod.promo_price || '',
        stock: prod.stock,
        description: prod.description || '',
        frame_type: prod.frame_type || 'Square',
        color: prod.color || 'Black',
        thumbnail: prod.thumbnail || '',
        images: prod.images || []
      });
    } else {
      setCurrentProduct(null);
      setDiscountPercent('');
      setFormData({
        name: '',
        category_id: categories[0]?.id || 1,
        subcategory: 'Casual',
        price: '',
        promo_price: '',
        stock: '',
        description: '',
        frame_type: 'Square',
        color: 'Black',
        thumbnail: '',
        images: []
      });
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = {
        ...prev,
        [name]: name === 'category_id' || name === 'price' || name === 'promo_price' || name === 'stock'
          ? (value === '' ? '' : Number(value))
          : value
      };

      if (name === 'price') {
        const p = value === '' ? 0 : Number(value);
        if (discountPercent !== '') {
          const pct = Number(discountPercent);
          if (p > 0 && pct > 0) {
            updated.promo_price = Math.round(p * (1 - pct / 100));
          }
        } else if (updated.promo_price !== '') {
          const pp = Number(updated.promo_price);
          if (p > 0 && pp > 0 && pp < p) {
            setDiscountPercent(Math.round(((p - pp) / p) * 100));
          } else {
            setDiscountPercent('');
          }
        }
      }

      if (name === 'promo_price') {
        const pp = value === '' ? 0 : Number(value);
        const p = Number(updated.price);
        if (p > 0 && pp > 0 && pp < p) {
          setDiscountPercent(Math.round(((p - pp) / p) * 100));
        } else {
          setDiscountPercent('');
        }
      }

      return updated;
    });
  };

  const handleDiscountPercentChange = (e) => {
    const value = e.target.value;
    if (value === '') {
      setDiscountPercent('');
      setFormData(prev => ({ ...prev, promo_price: '' }));
      return;
    }

    const pct = Number(value);
    setDiscountPercent(pct);

    const price = Number(formData.price);
    if (price > 0) {
      const calculatedPromoPrice = Math.round(price * (1 - pct / 100));
      setFormData(prev => ({ ...prev, promo_price: calculatedPromoPrice }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, thumbnail: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleGalleryFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          images: [...(prev.images || []), reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleRemoveGalleryImage = (indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, index) => index !== indexToRemove)
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (modalType === 'add') {
        await productService.create(formData);
      } else {
        await productService.update(currentProduct.id, formData);
      }
      await loadProducts();
      setShowModal(false);
    } catch (error) {
      alert('Gagal memproses produk: ' + error.message);
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
      setLoading(true);
      try {
        await productService.delete(id);
        await loadProducts();
      } catch (error) {
        alert('Gagal menghapus produk: ' + error.message);
        setLoading(false);
      }
    }
  };

  const getCategoryName = (catId) => {
    const category = categories.find((c) => c.id === catId);
    return category ? category.name : 'Unisex';
  };

  return (
    <div className="admin-products-container">
      <div className="products-title-row">
        <h2>Kelola Produk</h2>
        <button onClick={() => handleOpenModal('add')} className="btn-accent flex-align">
          <Plus size={16} /> Tambah Produk
        </button>
      </div>

      <div className="admin-table-card">
        <div className="table-responsive">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>Gambar</th>
                <th>Nama Produk</th>
                <th>Kategori</th>
                <th>Harga Normal</th>
                <th>Harga Promo</th>
                <th>Stok</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td>
                    <img src={prod.thumbnail} alt={prod.name} className="table-product-thumb" />
                  </td>
                  <td>
                    <span className="table-product-name">{prod.name}</span>
                  </td>
                  <td>{getCategoryName(prod.category_id)}</td>
                  <td>{formatCurrency(prod.price)}</td>
                  <td>{prod.promo_price ? formatCurrency(prod.promo_price) : '-'}</td>
                  <td>
                    <span className={`stock-badge ${prod.stock > 10 ? 'stock-high' : 'stock-low'}`}>
                      {prod.stock}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons-cell">
                      <button onClick={() => handleOpenModal('edit', prod)} className="btn-table-action btn-edit" title="Edit Produk">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDeleteProduct(prod.id)} className="btn-table-action btn-delete" title="Hapus Produk">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box">
            <div className="admin-modal-header">
              <h3>{modalType === 'add' ? 'Tambah Produk Baru' : 'Edit Detail Produk'}</h3>
              <button onClick={() => setShowModal(false)} className="close-modal-btn">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="admin-modal-form">
              <div className="modal-form-fields">
                <div className="form-group-admin">
                  <label>Nama Produk *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>

                <div className="form-row-admin">
                  <div className="form-group-admin flex-1">
                    <label>Kategori Utama *</label>
                    <select name="category_id" value={formData.category_id} onChange={handleInputChange}>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Subkategori *</label>
                    <select name="subcategory" value={formData.subcategory} onChange={handleInputChange}>
                      <option value="Casual">Casual</option>
                      <option value="Formal">Formal</option>
                      <option value="Sport">Sport</option>
                      <option value="Vintage">Vintage</option>
                      <option value="Blue Light">Blue Light</option>
                    </select>
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Stok *</label>
                    <input type="number" name="stock" value={formData.stock} onChange={handleInputChange} min="0" required />
                  </div>
                </div>

                <div className="form-row-admin">
                  <div className="form-group-admin flex-1">
                    <label>Harga Normal *</label>
                    <input type="number" name="price" value={formData.price} onChange={handleInputChange} min="0" required />
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Diskon (%)</label>
                    <input type="number" name="discount_percent" value={discountPercent} onChange={handleDiscountPercentChange} min="0" max="100" placeholder="0" />
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Harga Promo (Opsional)</label>
                    <input type="number" name="promo_price" value={formData.promo_price} onChange={handleInputChange} min="0" />
                  </div>
                </div>

                <div className="form-row-admin">
                  <div className="form-group-admin flex-1">
                    <label>Bentuk Frame *</label>
                    <select name="frame_type" value={formData.frame_type} onChange={handleInputChange}>
                      <option value="Square">Square</option>
                      <option value="Round">Round</option>
                      <option value="Rectangle">Rectangle</option>
                      <option value="Aviator">Aviator</option>
                    </select>
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Warna Utama *</label>
                    <input type="text" name="color" value={formData.color} onChange={handleInputChange} placeholder="Contoh: Black" required />
                  </div>
                </div>

                <div className="form-group-admin">
                  <label>Gambar Utama (Thumbnail) *</label>
                  <input type="file" accept="image/*" onChange={handleFileChange} />
                  {formData.thumbnail && (
                    <div style={{ marginTop: '10px' }}>
                      <img src={formData.thumbnail} alt="Preview" style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '8px' }} />
                      <button 
                        type="button" 
                        onClick={() => setFormData(prev => ({ ...prev, thumbnail: '' }))} 
                        className="btn-delete"
                        style={{ marginTop: '5px', padding: '6px 10px', fontSize: '12px', background: '#d9534f', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Trash2 size={12} /> Hapus Gambar Utama
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-group-admin">
                  <label>Galeri Gambar Tambahan</label>
                  <input type="file" accept="image/*" multiple onChange={handleGalleryFileChange} />
                  
                  {formData.images && formData.images.length > 0 && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: '10px', marginTop: '10px' }}>
                      {formData.images.map((img, index) => (
                        <div key={index} style={{ position: 'relative', width: '80px', height: '80px', borderRadius: '6px', overflow: 'hidden', border: '1px solid #ddd' }}>
                          <img src={img} alt={`Gallery preview ${index + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <button 
                            type="button"
                            onClick={() => handleRemoveGalleryImage(index)}
                            style={{ position: 'absolute', top: '2px', right: '2px', padding: '2px', background: 'rgba(217, 83, 79, 0.9)', color: '#fff', border: 'none', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            title="Hapus dari Galeri"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group-admin">
                  <label>Deskripsi Produk *</label>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" required></textarea>
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Batal</button>
                <button type="submit" className="btn-accent">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
