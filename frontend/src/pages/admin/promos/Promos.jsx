import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { promoService } from '../../../services/promoService';

const initialFormState = {
  title: '',
  description: '',
  discount_percent: '',
  start_date: '',
  end_date: '',
  status: 'active',
  image: ''
};

const Promos = () => {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('add');
  const [currentPromo, setCurrentPromo] = useState(null);
  const [formData, setFormData] = useState(initialFormState);

  const loadPromos = async () => {
    try {
      const data = await promoService.getAll();
      setPromos(data);
    } catch (error) {
      console.warn('API error loading promos:', error.message);
      setPromos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPromos();
  }, []);

  const handleOpenModal = (type, promo = null) => {
    setModalType(type);
    if (type === 'edit' && promo) {
      setCurrentPromo(promo);
      setFormData({
        title: promo.title || '',
        description: promo.description || '',
        discount_percent: promo.discount_percent || '',
        start_date: promo.start_date || '',
        end_date: promo.end_date || '',
        status: promo.status || 'active',
        image: promo.image || ''
      });
    } else {
      setCurrentPromo(null);
      setFormData(initialFormState);
    }
    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === 'discount_percent' ? Number(value) : value }));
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
        await promoService.create(formData);
      } else {
        await promoService.update(currentPromo.id, formData);
      }
      await loadPromos();
      setShowModal(false);
    } catch (error) {
      alert('Gagal menyimpan promo: ' + error.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus promo ini?')) return;
    try {
      await promoService.delete(id);
      await loadPromos();
    } catch (error) {
      alert('Gagal menghapus promo: ' + error.message);
    }
  };

  if (loading) {
    return <div className="loading-spinner-container">Memuat Promo...</div>;
  }

  return (
    <div className="admin-products-container">
      <div className="products-title-row">
        <h2>Kelola Promo</h2>
        {/* Add Promo button disabled */}
      </div>

      <div className="admin-table-card">
        <div className="table-responsive">
          <table className="admin-products-table">
            <thead>
              <tr>
                <th>Gambar</th>
                <th>Nama Promo</th>
                <th>Diskon</th>
                <th>Tanggal Mulai</th>
                <th>Tanggal Berakhir</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {promos.map((promo) => (
                <tr key={promo.id}>
                  <td>
                    {promo.image ? (
                      <img src={promo.image} alt={promo.title} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }} />
                    ) : (
                      <div style={{ width: '56px', height: '56px', borderRadius: '8px', background: '#f3efe8', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8d7b5e' }}>No Img</div>
                    )}
                  </td>
                  <td><strong>{promo.title}</strong></td>
                  <td><span style={{ color: '#D35B3B', fontWeight: 'bold' }}>{promo.discount_percent}%</span></td>
                  <td>{promo.start_date}</td>
                  <td>{promo.end_date}</td>
                  <td>
                    <span className="status-label status-completed">{promo.status}</span>
                  </td>
                  <td>
                      <div className="action-buttons-cell">
                        <button onClick={() => handleOpenModal('edit', promo)} className="btn-table-action btn-edit" title="Edit Promo">
                          <Edit2 size={14} />
                        </button>
                        {/* Delete disabled */}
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
              <h3>{modalType === 'add' ? 'Tambah Promo' : 'Edit Promo'}</h3>
              <button onClick={() => setShowModal(false)} className="close-modal-btn">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-modal-form">
              <div className="modal-form-fields">
                <div className="form-group-admin">
                  <label>Nama Promo *</label>
                  <input type="text" name="title" value={formData.title} onChange={handleInputChange} required />
                </div>

                <div className="form-group-admin">
                  <label>Kalimat Deskripsi Promo (Ditampilkan di Banner Beranda) *</label>
                  <textarea name="description" value={formData.description} onChange={handleInputChange} rows="2" placeholder="Contoh: Dapatkan diskon 50% untuk seluruh koleksi kacamata terpilih." required></textarea>
                </div>

                <div className="form-row-admin">
                  <div className="form-group-admin flex-1">
                    <label>Diskon (%) *</label>
                    <input type="number" name="discount_percent" value={formData.discount_percent} onChange={handleInputChange} min="0" max="100" required />
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Status</label>
                    <select name="status" value={formData.status} onChange={handleInputChange}>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="form-row-admin">
                  <div className="form-group-admin flex-1">
                    <label>Tanggal Mulai *</label>
                    <input type="date" name="start_date" value={formData.start_date} onChange={handleInputChange} required />
                  </div>
                  <div className="form-group-admin flex-1">
                    <label>Tanggal Berakhir *</label>
                    <input type="date" name="end_date" value={formData.end_date} onChange={handleInputChange} required />
                  </div>
                </div>

                <div className="form-group-admin">
                  <label>Gambar Promo</label>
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

export default Promos;
