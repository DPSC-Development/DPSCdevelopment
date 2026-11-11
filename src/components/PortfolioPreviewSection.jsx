import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import PortfolioCard from './PortfolioCard';

export default function PortfolioPreviewSection({ onOpenAllPortfolio }) {
  const previewProjects = [
    {
      id: 'bem-fest',
      title: 'HIMPUNAN MAHASISWA DIGITAL',
      categoryLabel: 'Website Organisasi Kampus',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'kopi-seduh',
      title: 'KOPI KARYA UMKM',
      categoryLabel: 'Website Katalog Produk UMKM',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'sinergi-logistik',
      title: 'LOGISTIC CONNECT PROFILE',
      categoryLabel: 'Website Company Profile & Korporat',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      link: '',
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
          <Reveal style={{ maxWidth: '540px' }}>
            <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
              <span>REKAM JEJAK NYATA</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.75rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15 }}>
              PREVIEW PORTOFOLIO UNGGULAN
            </h2>
          </Reveal>

          <Reveal delay={100} style={{ maxWidth: '440px' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Pilihan karya representatif yang mewakili standar pengerjaan dan performa rekayasa web dari tim DPS'C.
            </p>
          </Reveal>
        </div>

        {/* Portfolio Cards Grid: Nama Web/Perusahaan & Kategori */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '3.5rem',
          }}
        >
          {previewProjects.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 95} style={{ height: '100%' }}>
              <PortfolioCard project={p} />
            </Reveal>
          ))}
        </div>

        {/* Big Dark Banner underneath matching reference */}
        <Reveal delay={120}>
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
              Eksplorasi database portofolio kampus, komersial hingga sistem internal yang telah kami rilis.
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
        </Reveal>
      </div>
    </section>
  );
}
