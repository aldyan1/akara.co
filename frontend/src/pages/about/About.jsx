import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page-container container">
      {/* Hero Header */}
      <section className="about-header-section">
        <span className="sub-tag">CERITA BRAND KAMI</span>
        <h1 className="about-title">TENTANG AKARA.CO</h1>
        <p className="about-lead">Menghadirkan kenyamanan, perlindungan, dan estetika premium bagi setiap pandangan mata.</p>
      </section>

      {/* Brand Story */}
      <section className="brand-story-grid">
        <div className="story-image-box">
          <img 
            src="/images/akara_logo.png" 
            alt="Akara Eyewear Logo" 
          />
        </div>
        <div className="story-text-box">
          <h2>Sejarah &amp; Dedikasi</h2>
          <hr className="title-divider" />
          <p>Akara.co didirikan atas dasar keyakinan bahwa kacamata bukan sekadar alat bantu penglihatan atau aksesoris penunjang gaya biasa, melainkan cerminan dari identitas, kenyamanan, dan rasa percaya diri setiap individu.</p>
          <p>Melihat kebutuhan masyarakat akan kacamata premium dengan harga rasional, kami bermitra dengan produsen material terbaik untuk memproduksi frame dari bahan Acetate Premium, Titanium berkualitas tinggi, dan lensa berstandar optik resmi yang dilengkapi filter radiasi biru maupun UV400.</p>
          <p>Setiap pasang kacamata Akara dirancang melalui proses pengerjaan detail yang presisi, menghasilkan bentuk frame ergonomis dengan sentuhan estetika minimalis modern, menjadikannya andalan gaya hidup kontemporer Anda.</p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission-cards-grid">
        <div className="vm-card">
          <span className="card-num">01</span>
          <h3>VISI KAMI</h3>
          <p>Menjadi brand eyewear premium lokal nomor satu di Indonesia yang dikenal karena keunggulan desain minimalis, keandalan kualitas material produk, dan komitmen memberikan pelayanan pelanggan terbaik di setiap waktu.</p>
        </div>
        <div className="vm-card">
          <span className="card-num">02</span>
          <h3>MISI KAMI</h3>
          <p>Menyediakan kacamata berkualitas tinggi yang memenuhi aspek estetika fesyen global dan keunggulan medis perlindungan mata, mengutamakan kenyamanan pengguna, serta menyederhanakan proses belanja secara online terpercaya.</p>
        </div>
      </section>
    </div>
  );
};

export default About;
