import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import Reveal from './Reveal';
import PortfolioCard from './PortfolioCard';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/contentData';

const INITIAL_PORTFOLIO_LIMIT = 9;

export default function PortfolioCatalogPage({ onBackToHome, onConsultWithProject }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = PORTFOLIO_PROJECTS.filter(
    (p) => selectedCategory === 'all' || p.categoryKey === selectedCategory
  );
  const hasMoreProjects = filteredProjects.length > INITIAL_PORTFOLIO_LIMIT;
  const visibleProjects =
    hasMoreProjects && !showAll
      ? filteredProjects.slice(0, INITIAL_PORTFOLIO_LIMIT)
      : filteredProjects;

  const handleSelectCategory = (key) => {
    setSelectedCategory(key);
    setShowAll(false);
  };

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
                  fontSize: 'clamp(1.75rem, 5vw, 3.75rem)',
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
      <section style={{ paddingTop: '2.75rem', paddingBottom: '5rem', backgroundColor: 'var(--color-bg)' }}>
        <div className="container">
          {/* Category Filter Bar */}
          <Reveal>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '1.25rem',
                paddingBottom: '1.5rem',
                marginBottom: '2.25rem',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.04em' }}>
                  KATEGORI PROYEK:
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {PORTFOLIO_CATEGORIES.map((c) => {
                    const isActive = selectedCategory === c.key;
                    return (
                      <button
                        key={c.key}
                        onClick={() => handleSelectCategory(c.key)}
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
                  padding: '0.45rem 0.85rem',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-xs)',
                }}
              >
                {hasMoreProjects && !showAll
                  ? `${visibleProjects.length} dari ${filteredProjects.length} Proyek Ditampilkan`
                  : `${filteredProjects.length} Proyek Ditampilkan`}
              </div>
            </div>
          </Reveal>

        {/* 3-Column Project Grid Cards: Nama Web/Perusahaan & Kategori (Maks 9 Awal) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '1.75rem',
            marginBottom: hasMoreProjects ? '2.25rem' : '4rem',
          }}
        >
          {visibleProjects.map((p, idx) => (
            <Reveal key={p.id} delay={(idx % 3) * 85} style={{ height: '100%' }}>
              <PortfolioCard project={p} />
            </Reveal>
          ))}
        </div>

        {/* Tombol Lihat Semua jika proyek > 9 */}
        {hasMoreProjects && (
          <Reveal delay={80}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
              <button
                onClick={() => setShowAll((prev) => !prev)}
                className="btn btn-outline"
                style={{
                  padding: '0.85rem 1.85rem',
                  fontSize: '0.88rem',
                  fontWeight: 800,
                  borderColor: 'var(--color-navy)',
                  letterSpacing: '0.03em',
                }}
              >
                {showAll ? (
                  <>
                    <span>TAMPILKAN LEBIH SEDIKIT</span>
                    <ChevronUp size={17} />
                  </>
                ) : (
                  <>
                    <span>LIHAT SEMUA PORTOFOLIO ({filteredProjects.length})</span>
                    <ChevronDown size={17} />
                  </>
                )}
              </button>
            </div>
          </Reveal>
        )}

        {/* Big Dark CTA Banner matching Reference */}
        <Reveal delay={100}>
          <div
            style={{
              backgroundColor: 'var(--color-navy)',
              borderRadius: 'var(--radius-md)',
              padding: 'clamp(1.5rem, 4.5vw, 3.5rem)',
            color: '#FFFFFF',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '2rem',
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
              SIAP MEMULAI PROYEK TERBAIK?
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

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flex: '1 1 250px', width: '100%', maxWidth: '340px' }}>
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
    </div>
  );
}
