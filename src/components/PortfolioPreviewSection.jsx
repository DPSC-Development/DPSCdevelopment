import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function PortfolioPreviewSection({ onOpenAllPortfolio, onSelectProject }) {
  const previewProjects = [
    {
      id: 'bem-fest',
      tag: 'KAMPUS & EVENT',
      title: 'HIMPUNAN MAHASISWA DIGITAL',
      client: 'BEM & Himpunan Kampus',
      desc: 'Platform pendaftaran digital terpadu, informasi kepanitiaan, dan sistem pendaftaran anggota baru bebas antrean.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'kopi-seduh',
      tag: 'UMKM & KATALOG',
      title: 'KOPI KARYA UMKM',
      client: 'Roastery & Kedai Kopi',
      desc: 'Katalog interaktif menu kopi dengan pemesanan cepat langsung ke WhatsApp, dilengkapi navigasi rasa produk.',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'sinergi-logistik',
      tag: 'INSTANSI & BISNIS',
      title: 'LOGISTIC CONNECT PROFILE',
      desc: 'Company profile korporat modern dengan fitur penawaran tender instansi dan pelacakan armada ekspedisi.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="portofolio-preview" className="section-padding" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        {/* Header Grid */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3.5rem',
          }}
        >
          <div style={{ maxWidth: '540px' }}>
            <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
              <span>REKAM JEJAK NYATA</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.75rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15 }}>
              PREVIEW PORTOFOLIO UNGGULAN
            </h2>
          </div>

          <div style={{ maxWidth: '440px' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Pilihan proyek terverifikasi yang mewakili standar kerja dan performa rekayasa web yang kami rilis untuk klien kami.
            </p>
          </div>
        </div>

        {/* 3 Mockup Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '3.5rem',
          }}
        >
          {previewProjects.map((p) => (
            <div
              key={p.id}
              className="card"
              onClick={onOpenAllPortfolio}
              style={{
                cursor: 'pointer',
                padding: '0',
                overflow: 'hidden',
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Image Frame */}
                <div style={{ position: 'relative', height: '230px', backgroundColor: '#EAECE6', overflow: 'hidden' }}>
                  <img
                    src={p.image}
                    alt={p.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {/* Tag inside image */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: 'rgba(12, 20, 26, 0.9)',
                      color: '#FFFFFF',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: 'var(--radius-xs)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {p.tag}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '1.75rem 1.5rem 1.25rem 1.5rem' }}>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                    {p.desc}
                  </p>
                </div>
              </div>

              {/* Bottom footer bar */}
              <div
                style={{
                  padding: '0.9rem 1.5rem',
                  borderTop: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  fontWeight: 750,
                  color: 'var(--color-navy)',
                }}
              >
                <span>LIHAT STUDI KASUS</span>
                <ArrowRight size={15} />
              </div>
            </div>
          ))}
        </div>

        {/* Big Dark Banner underneath matching reference */}
        <div
          style={{
            backgroundColor: 'var(--color-navy)',
            borderRadius: 'var(--radius-md)',
            padding: 'clamp(2rem, 4vw, 3rem)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
          }}
        >
          <div style={{ maxWidth: '620px' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--color-lime)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.65rem',
              }}
            >
              EKSPLORASI SELURUH PROYEK
            </span>
            <h3 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.85rem)', color: '#FFFFFF', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
              INGIN MELIHAT LEBIH BANYAK STUDI KASUS PROYEK?
            </h3>
            <p style={{ color: '#94A3B8', fontSize: '0.925rem', lineHeight: 1.6 }}>
              Eksplorasi database studi kasus, portofolio kampus, komersial hingga sistem internal yang telah kami rilis.
            </p>
          </div>

          <button
            onClick={onOpenAllPortfolio}
            className="btn btn-primary"
            style={{ padding: '0.85rem 1.65rem', fontSize: '0.88rem' }}
          >
            LIHAT SEMUA PORTOFOLIO KAMI
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
