import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="contact-page-container container">
      {/* Header */}
      <section className="contact-header-section">
        <span className="sub-tag">HUBUNGI KAMI</span>
        <h1 className="contact-title">KONTAK AKARA.CO</h1>
        <p className="contact-lead">Apakah Anda memiliki pertanyaan mengenai pemesanan, produk, atau sekadar saran? Hubungi tim kami.</p>
      </section>

      {/* Main Grid */}
      <div className="contact-main-grid">
        {/* Info Column */}
        <div className="contact-info-column">
          <h2>Informasi Kontak</h2>
          <hr className="title-divider" />
          <p className="info-desc">Customer care kami siap melayani Anda pada hari Senin - Sabtu pukul 09.00 - 18.00 WIB.</p>

          <div className="info-cards-list">
            <div className="info-card-item">
              <div className="icon-wrapper">
                <MapPin size={20} />
              </div>
              <div className="info-text">
                <h3>Kantor Pusat</h3>
                <p>Jl. Jenderal Sudirman No. 128, Karet Semanggi, Setiabudi, Jakarta Pusat, DKI Jakarta 10220</p>
              </div>
            </div>

            <div className="info-card-item">
              <div className="icon-wrapper">
                <Mail size={20} />
              </div>
              <div className="info-text">
                <h3>Email Dukungan</h3>
                <p>support@akara.co</p>
                <p>info@akara.co</p>
              </div>
            </div>

            <div className="info-card-item">
              <div className="icon-wrapper">
                <Phone size={20} />
              </div>
              <div className="info-text">
                <h3>Hubungi Kami (WhatsApp)</h3>
                <p>+62 812-3456-7890</p>
                <p>+62 812-9876-5432</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="contact-form-column">
          <h2>Kirim Pesan</h2>
          <hr className="title-divider" />
          
          {submitted && (
            <div className="contact-success-box">
              <CheckCircle size={20} />
              <div>
                <h4>Pesan Terkirim!</h4>
                <p>Terima kasih telah menghubungi kami. Tim support kami akan segera merespon pesan Anda melalui email.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="contact-form">
            <div className="form-group-contact">
              <label>Nama Lengkap *</label>
              <input 
                type="text" 
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required 
              />
            </div>
            
            <div className="form-group-contact">
              <label>Alamat Email *</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required 
              />
            </div>

            <div className="form-group-contact">
              <label>Nomor Telepon (Opsional)</label>
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group-contact">
              <label>Pesan *</label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-accent mt-10">
              KIRIM PESAN
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
