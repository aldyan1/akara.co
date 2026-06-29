import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { MOCK_BANNERS } from '../../../utils/constants';
import { bannerService } from '../../../services/bannerService';
import './Banners.css';

const Banners = () => {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add'); // 'add' or 'edit'
  const [currentBanner, setCurrentBanner] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    image: '',
    button_text: 'BELANJA SEKARANG',
    button_link: '/pria',
    status: 'active'
  });

  const loadBanners = async () => {
    try {
      const data = await bannerService.getAll();
      setBanners(data);
    } catch (error) {
      console.warn('API error loading banners, using fallback:', error.message);
      setBanners(MOCK_BANNERS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBanners();
  }, []);

  const handleOpenModal = (type, banner = null) => {
    setModalType(type);
    if (type === 'edit' && banner) {
      setCurrentBanner(banner);
      setFormData({
        title: banner.title,
        subtitle: banner.subtitle || '',
        image: banner.image,
        button_text: banner.button_text || '',
        button_link: banner.button_link || '',
        status: banner.status || 'active'
      });
    } else {
      setCurrentBanner(null);
      setFormData({
        title: '',
        subtitle: '',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=80',
        button_text: 'SHOP NOW',
        button_link: '/pria',
        status: 'active'
      });
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (modalType === 'add') {
        await bannerService.create(formData);
      } else {
        await bannerService.update(currentBanner.id, formData);
      }
      await loadBanners();
      setShowModal(false);
    } catch (error) {
      alert('Gagal memproses banner: ' + error.message);
      setLoading(false);
    }
  };

  const handleDeleteBanner = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus banner ini?")) {
      setLoading(true);
      try {
        await bannerService.delete(id);
        await loadBanners();
      } catch (error) {
        alert('Gagal menghapus banner: ' + error.message);
        setLoading(false);
      }
    }
  };

  if (loading) {
    return <div className="loading-spinner-container">Memuat Banner...</div>;
  }

  return (
    <div className="admin-products-container">
      <div className="products-title-row">
        <h2>Kelola Banner</h2>
        <button onClick={() => handleOpenModal('add')} className="btn-accent flex-align">
          <Plus size={16} /> Tambah Banner
        </button>
      </div>

      <div className="admin-table-card">
        <div className="table-responsive">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>Gambar</th>
                <th>Judul Banner</th>
                <th>Subjudul</th>
                <th>Tombol</th>
                <th>Link</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {banners.map(b => (
                <tr key={b.id}>
                  <td>
                    <img src={b.image} alt={b.title} style={{ width: '80px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                  </td>
                  <td><strong>{b.title}</strong></td>
                  <td>{b.subtitle}</td>
                  <td><code>{b.button_text}</code></td>
                  <td><code>{b.button_link}</code></td>
                  <td>
                    <span className={`status-badge ${b.status === 'active' ? 'status-completed' : 'status-pending'}`}>
                      {b.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons-cell">
                      <button 
                        onClick={() => handleOpenModal('edit', b)} 
                        className="btn-table-action btn-edit"
                        title="Edit Banner"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDeleteBanner(b.id)} 
                        className="btn-table-action btn-delete"
                        title="Hapus Banner"
                      >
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

      {/* Banner Form Modal */}
      {showModal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-box">
            <div className="admin-modal-header">
              <h3>{modalType === 'add' ? 'Tambah Banner Baru' : 'Edit Detail Banner'}</h3>
              <button onClick={() => setShowModal(false)} className="close-modal-btn">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit} className="admin-modal-form">
              <div className="modal-form-fields">
                <div className="form-group-admin">
                  <label>Judul Banner *</label>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    required 
                  />
                </div>

                <div className="form-group-admin">
                  <label>Subjudul</label>
                  <input 
                    type="text" 
                    name="subtitle"
                    value={formData.subtitle}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group-admin">
                  <label>Pilih Gambar Banner *</label>
                  <input 
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                  {formData.image && (
                    <div style={{ marginTop: '10px' }}>
                      <img
                        src={formData.image}
                        alt="Preview banner"
                        style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', borderRadius: '8px' }}
                      />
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

                <div className="form-row-admin">
                  <div className="form-group-admin flex-1">
                    <label>Teks Tombol</label>
                    <input 
                      type="text" 
                      name="button_text"
                      value={formData.button_text}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Link Tombol</label>
                    <input 
                      type="text" 
                      name="button_link"
                      value={formData.button_link}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group-admin">
                  <label>Status</label>
                  <select 
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="admin-modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">
                  Batal
                </button>
                <button type="submit" className="btn-accent">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Banners;
