import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { categoryService } from '../../../services/categoryService';
import './Categories.css';

const initialFormState = {
  name: '',
  description: '',
  image: ''
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentCategory, setCurrentCategory] = useState(null);
  const [formData, setFormData] = useState(initialFormState);

  const loadCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (error) {
      console.warn('API error loading categories:', error.message);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleOpenModal = (type, category = null) => {
    setModalType(type);
    if (type === 'edit' && category) {
      setCurrentCategory(category);
      setFormData({
        name: category.name || '',
        description: category.description || '',
        image: category.image || ''
      });
    } else {
      setCurrentCategory(null);
      setFormData(initialFormState);
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'add') {
        await categoryService.create(formData);
      } else {
        await categoryService.update(currentCategory.id, formData);
      }
      await loadCategories();
      setShowModal(false);
    } catch (error) {
      alert('Gagal menyimpan kategori: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus kategori ini?')) return;
    try {
      await categoryService.delete(id);
      await loadCategories();
    } catch (error) {
      alert('Gagal menghapus kategori: ' + error.message);
    }
  };

  if (loading) {
    return <div className="loading-spinner-container">Memuat Kategori...</div>;
  }

  return (
    <div className="admin-products-container">
      <div className="products-title-row">
        <h2>Kelola Kategori</h2>
        <button onClick={() => handleOpenModal('add')} className="btn-accent flex-align">
          <Plus size={16} /> Tambah Kategori
        </button>
      </div>

      <div className="admin-table-card">
        <div className="table-responsive">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>Gambar</th>
                <th>Nama Kategori</th>
                <th>Slug</th>
                <th>Deskripsi</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td>
                    {cat.image ? (
                      <img src={cat.image} alt={cat.name} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }} />
                    ) : (
                      <div style={{ width: '56px', height: '56px', borderRadius: '8px', background: '#f3efe8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8d7b5e' }}>No Img</div>
                    )}
                  </td>
                  <td><strong>{cat.name}</strong></td>
                  <td><code>/{cat.slug}</code></td>
                  <td>{cat.description}</td>
                  <td>
                    <div className="action-buttons-cell">
                      <button onClick={() => handleOpenModal('edit', cat)} className="btn-table-action btn-edit" title="Edit Kategori">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(cat.id)} className="btn-table-action btn-delete" title="Hapus Kategori">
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
              <h3>{modalType === 'add' ? 'Tambah Kategori' : 'Edit Kategori'}</h3>
              <button onClick={() => setShowModal(false)} className="close-modal-btn">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-modal-form">
              <div className="modal-form-fields">
                <div className="form-group-admin">
                  <label>Nama Kategori *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
                </div>

                <div className="form-group-admin">
                  <label>Gambar Kategori</label>
                  <input type="file" accept="image/*" onChange={handleFileChange} />
                  {formData.image && (
                    <div style={{ marginTop: '10px' }}>
                      <img src={formData.image} alt="Preview" style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '8px' }} />
                      <button 
                        type="button" 
                        onClick={() => setFormData(prev => ({ ...prev, image: '' }))} 
                        className="btn-delete"
                        style={{ marginTop: '5px', padding: '6px 10px', fontSize: '12px', background: '#d9534f', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                      >
                        <Trash2 size={12} /> Hapus Gambar
                      </button>
                    </div>
                  )}
                </div>

                <div className="form-group-admin">
                  <label>Deskripsi</label>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3"></textarea>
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

export default Categories;
