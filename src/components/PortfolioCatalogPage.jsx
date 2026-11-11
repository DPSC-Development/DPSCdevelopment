import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Check, Zap } from 'lucide-react';
import Reveal from './Reveal';

export default function PortfolioCatalogPage({ onBackToHome, onConsultWithProject }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const stats = [
    { number: 'Teruji', label: 'Solusi Digital Terverifikasi' },
    { number: '99.4%', label: 'Client Satisfaction Index' },
    { number: '4.9 / 5.0', label: 'Rata-rata Rating Klien' },
    { number: '100%', label: 'On-Time Milestones Delivered' },
  ];

  const categories = [
    { key: 'all', label: 'SEMUA PROYEK' },
    { key: 'kampus', label: 'ORGANISASI KAMPUS' },
    { key: 'umkm', label: 'UMKM & KATALOG' },
    { key: 'instansi', label: 'COMPANY PROFILE & INSTANSI' },
    { key: 'sistem', label: 'WEB APP & SISTEM' },
  ];

  const catalogProjects = [
    {
      id: 'simfoni-kampus',
      categoryKey: 'kampus',
      title: 'SIMFONI KAMPUS 2026',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'artisan-woodcraft',
      categoryKey: 'umkm',
      title: 'ARTISAN WOODCRAFT',
      year: '2025',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'dinas-inovasi',
      categoryKey: 'instansi',
      title: 'DINAS INOVASI DAERAH',
      year: '2025',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'kedai-kopi',
      categoryKey: 'umkm',
      title: 'KEDAI KOPI KILAT',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'bem-teknik',
      categoryKey: 'kampus',
      title: 'BEM FAKULTAS TEKNIK',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'nexa-studio',
      categoryKey: 'instansi',
      title: 'NEXA STUDIO ARCHITECTURE',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'logistic-tracker',
      categoryKey: 'sistem',
      title: 'LOGISTIC TRACKER',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
    {
      id: 'pesta-wirausaha',
      categoryKey: 'kampus',
      title: 'PESTA WIRAUSAHA MUDA',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
      link: '',
    },
  ];

  const filteredProjects = catalogProjects.filter(
    (p) => selectedCategory === 'all' || p.categoryKey === selectedCategory
  );

  return (
    <div>
      {/* Dedicated Portfolio Hero Section matching Beranda Aesthetic */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          paddingTop: '2rem',
          paddingBottom: 'clamp(3.25rem, 6vw, 4.75rem)',
        }}
      >
        {/* Subtle Architectural Grid Background */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, rgba(12, 20, 26, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(12, 20, 26, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Subtle Ambient Lime Glow */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '54%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'min(640px, 88vw)',
            height: '260px',
            background: 'radial-gradient(circle, rgba(217, 218, 22, 0.13) 0%, rgba(217, 218, 22, 0) 70%)',
            pointerEvents: 'none',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          {/* Compact Top Back Navigation */}
          <div style={{ marginBottom: '2rem' }}>
            <button
              onClick={onBackToHome}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.9rem',
                borderRadius: 'var(--radius-xs)',
                backgroundColor: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                fontSize: '0.78rem',
                fontWeight: 750,
                color: 'var(--color-navy)',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-navy)';
                e.currentTarget.style.backgroundColor = 'var(--color-lime-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.backgroundColor = 'var(--color-bg)';
              }}
            >
              <ArrowLeft size={14} />
              <span>Kembali ke Beranda</span>
            </button>
          </div>

          {/* Centered Hero Headline & Description */}
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <Reveal delay={0}>
              <h1
                style={{
                  fontSize: 'clamp(2.15rem, 5vw, 3.75rem)',
                  fontWeight: 800,
                  color: 'var(--color-navy)',
                  lineHeight: 1.2,
                  letterSpacing: '-0.035em',
                  marginBottom: '1.35rem',
                  textTransform: 'uppercase',
                }}
              >
                <span
                  className="highlight-lime"
                  style={{
                    marginBottom: '0.35rem',
                    padding: '0.06em 0.42em',
                    border: '2px solid var(--color-navy)',
                    boxShadow: '4px 4px 0 var(--color-navy)',
                  }}
                >
                  PORTOFOLIO
                </span>
                <br />
                PROYEK DIGITAL DPS'C
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p
                style={{
                  fontSize: 'clamp(0.98rem, 1.35vw, 1.08rem)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.7,
                  maxWidth: '620px',
                  margin: '0 auto',
                }}
              >
                Jelajahi berbagai solusi digital presisi tinggi yang telah kami rancang dan bangun untuk organisasi kampus, UMKM, instansi pemerintah, dan personal branding modern.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Catalog Content Body */}
      <section style={{ paddingTop: '3.5rem', paddingBottom: '5rem', backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          {/* 4 Metrics Cards Grid */}
          <div
            className="portfolio-stats-grid"
            style={{
              display: 'grid',
              gap: '1.25rem',
              marginBottom: '3.25rem',
            }}
          >
            {stats.map((s, idx) => (
              <Reveal key={idx} delay={idx * 75} style={{ height: '100%' }}>
                <div
                  style={{
                    height: '100%',
                    backgroundColor: 'var(--color-surface)',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.45rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.15rem', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1, marginBottom: '0.45rem' }}>
                      {s.number}
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-text-secondary)' }}>
                      {s.label}
                    </div>
                  </div>

                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '6px',
                      backgroundColor: 'var(--color-lime)',
                      border: '1px solid var(--color-navy)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-navy)',
                      flexShrink: 0,
                    }}
                  >
                    <Zap size={14} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Category Filter Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.04em' }}>
                KATEGORI REKAYASA WEB:
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {categories.map((c) => {
                  const isActive = selectedCategory === c.key;
                  return (
                    <button
                      key={c.key}
                      onClick={() => setSelectedCategory(c.key)}
                      style={{
                        padding: '0.55rem 1rem',
                        fontSize: '0.78rem',
                        fontWeight: 750,
                        borderRadius: 'var(--radius-xs)',
                        letterSpacing: '0.04em',
                        backgroundColor: isActive ? 'var(--color-navy)' : 'var(--color-surface)',
                        color: isActive ? '#FFFFFF' : 'var(--color-navy)',
                        border: isActive ? '1.5px solid var(--color-navy)' : '1px solid var(--color-border)',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--color-text-secondary)',
                padding: '0.4rem 0.75rem',
                backgroundColor: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xs)',
              }}
            >
              {filteredProjects.length} Karya Ditampilkan
            </div>
          </div>

        {/* 3-Column Project Grid Cards: HANYA JUDUL, TAHUN, DAN GAMBAR */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '4rem',
          }}
        >
          {filteredProjects.map((p, idx) => {
            const CardInner = (
              <div
                className="card"
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-surface)',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: p.link ? 'pointer' : 'default',
                  height: '100%',
                }}
              >
                {/* Photo Mockup Frame */}
                <div style={{ position: 'relative', height: '230px', backgroundColor: '#E2E5DC', overflow: 'hidden' }}>
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {p.link && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        backgroundColor: 'rgba(12, 20, 26, 0.85)',
                        color: '#FFFFFF',
                        borderRadius: '50%',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      title="Buka Website"
                    >
                      <ExternalLink size={15} />
                    </div>
                  )}
                </div>

                {/* Content: Cukup Judul & Tahun */}
                <div style={{ padding: '1.5rem' }}>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      fontWeight: 750,
                      color: 'var(--color-text-secondary)',
                      display: 'block',
                      marginBottom: '0.35rem',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Tahun {p.year}
                  </span>
                  <h3
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      color: 'var(--color-navy)',
                      textTransform: 'uppercase',
                      lineHeight: 1.25,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {p.title}
                  </h3>
                </div>
              </div>
            );

            return p.link ? (
              <Reveal key={p.id} delay={(idx % 3) * 85} style={{ height: '100%' }}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                >
                  {CardInner}
                </a>
              </Reveal>
            ) : (
              <Reveal key={p.id} delay={(idx % 3) * 85} style={{ height: '100%' }}>
                <div style={{ display: 'block', height: '100%' }}>
                  {CardInner}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Big Dark CTA Banner matching Reference */}
        <Reveal delay={100}>
          <div
            style={{
              backgroundColor: 'var(--color-navy)',
              borderRadius: 'var(--radius-md)',
              padding: 'clamp(2.5rem, 5vw, 4rem)',
            color: '#FFFFFF',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2.5rem',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--color-lime)',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '0.75rem',
              }}
            >
              SIAP MEMULAI KARYA TERBAIK?
            </span>

            <h2 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', textTransform: 'uppercase', lineHeight: 1.2, marginBottom: '1rem', color: '#FFFFFF' }}>
              PUNYA IDE PROYEK SERUPA ATAU INGIN SOLUSI KHUSUS UNTUK ORGANISASI & BISNIS ANDA?
            </h2>

            <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.75rem' }}>
              Diskusikan kebutuhan spesifik Anda bersama tim engineer & desainer DPS'C hari ini. Dapatkan estimasi proposal opsional, estimasi biaya transparan, serta jaminan ketepatan waktu.
            </p>

            {/* 3 Checkmarks */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', fontSize: '0.85rem', fontWeight: 650, color: '#E2E8F0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Check size={16} color="var(--color-lime)" strokeWidth={3} />
                <span>Diskusi konsep fleksibel</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Check size={16} color="var(--color-lime)" strokeWidth={3} />
                <span>Audit website gratis</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Check size={16} color="var(--color-lime)" strokeWidth={3} />
                <span>Penyusunan brief transparan</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', minWidth: '280px' }}>
            <button
              onClick={() => onConsultWithProject('Katalog Proyek Terpilih')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 1.6rem', fontSize: '0.88rem', textAlign: 'center' }}
            >
              KONSULTASIKAN PROYEK SEKARANG
              <ArrowRight size={17} />
            </button>

            <button
              onClick={onBackToHome}
              className="btn btn-outline"
              style={{ padding: '0.85rem 1.6rem', fontSize: '0.88rem', color: '#FFFFFF', backgroundColor: 'transparent', borderColor: '#334155' }}
            >
              ← KEMBALI KE BERANDA UTAMA
            </button>
          </div>
          </div>
        </Reveal>
        </div>
      </section>

      <style>{`
        .portfolio-stats-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 600px) {
          .portfolio-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .portfolio-stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
