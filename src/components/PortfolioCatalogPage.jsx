import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Check, Zap } from 'lucide-react';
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

  const workflowSteps = [
    {
      num: '01',
      title: 'DISKUSI & BRIEF',
      desc: 'Pembahasan sasaran bisnis, identifikasi target audiens, penetapan batasan teknis, serta penyusunan timeline pengerjaan yang transparan dan terukur.',
      duration: 'DURASI: 1 - 2 HARI KERJA',
    },
    {
      num: '02',
      title: 'WIREFRAME & DESAIN',
      desc: 'Pembuatan arsitektur informasi, wireframing komponen, serta desain interaktif modern dengan fokus pada kemudahan navigasi pengguna.',
      duration: 'DURASI: 3 - 5 HARI KERJA',
    },
    {
      num: '03',
      title: 'DEVELOPMENT CEPAT',
      desc: 'Pengkodean sistem arsitektur dengan stack modern. Klien mendapatkan tautan staging langsung untuk memantau progres harian secara nyata.',
      duration: 'DURASI: 5 - 10 HARI KERJA',
    },
    {
      num: '04',
      title: 'QA & DEPLOYMENT',
      desc: 'Uji performa lintas perangkat, optimasi SEO dasar, skenario stress-server pada waktu puncak, dokumentasi admin, dan pendampingan rilis.',
      duration: 'DURASI: 2 - 3 HARI KERJA',
    },
  ];

  const filteredProjects = catalogProjects.filter(
    (p) => selectedCategory === 'all' || p.categoryKey === selectedCategory
  );

  return (
    <div style={{ paddingTop: '2.5rem', paddingBottom: '5rem', backgroundColor: 'var(--color-bg)' }}>
      <div className="container">
        {/* Top Header Section matching Reference */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3rem',
          }}
        >
          <Reveal style={{ maxWidth: '680px' }}>
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
                fontWeight: 800,
                color: 'var(--color-navy)',
                lineHeight: 1.12,
                letterSpacing: '-0.035em',
                marginBottom: '1.25rem',
                textTransform: 'uppercase',
              }}
            >
              GALERI KARYA &amp;{' '}
              <span className="highlight-lime" style={{ margin: '0.1rem 0' }}>
                PORTOFOLIO
              </span><br />
              DPS'C
            </h1>

            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>
              Jelajahi berbagai solusi digital presisi tinggi yang telah kami rancang dan bangun untuk organisasi kampus, UMKM, instansi pemerintah, dan personal branding modern.
            </p>
          </Reveal>

          {/* Right box matching reference */}
          <Reveal delay={100}>
            <div
              style={{
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.5rem',
                maxWidth: '320px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'var(--color-lime)' }} />
                <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase' }}>
                  SKOR KECEPATAN TINGGI
                </span>
              </div>
              <p style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                Zero latency, responsive, modern tech stack.
              </p>
            </div>
          </Reveal>
        </div>

        {/* 4 Metrics Cards Grid matching Reference */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3.5rem',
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
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.25rem', fontWeight: 800, color: 'var(--color-navy)', lineHeight: 1, marginBottom: '0.45rem' }}>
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
                  }}
                >
                  <Zap size={14} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Category Filter Tabs matching Reference */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.85rem', letterSpacing: '0.04em' }}>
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

        {/* 3-Column Project Grid Cards: HANYA JUDUL, TAHUN, DAN GAMBAR */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '5rem',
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

        {/* Workflow Section matching Reference (ALUR KERJA PRESISI DPS'C) */}
        <div style={{ marginBottom: '5.5rem' }}>
          <Reveal>
            <div style={{ marginBottom: '2.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'block', marginBottom: '0.45rem' }}>
                STANDAR REKAYASA PRESISI
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem' }}>
                <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.75rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15 }}>
                  ALUR KERJA PRESISI DPS'C
                </h2>
                <p style={{ maxWidth: '440px', color: 'var(--color-text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                  Bagaimana kami mengeksekusi spesifikasi web menjadi solusi yang tangkas, terukur, dan bebas drama teknis dalam 4 tahap terukur.
                </p>
              </div>
            </div>
          </Reveal>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {workflowSteps.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 85} style={{ height: '100%' }}>
                <div
                  style={{
                    height: '100%',
                    backgroundColor: 'var(--color-surface)',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-lime)', lineHeight: 1, marginBottom: '1.25rem' }}>
                      {step.num}
                    </div>
                    <h3 style={{ fontSize: '1.15rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                      {step.desc}
                    </p>
                  </div>

                  <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--color-border)', fontSize: '0.68rem', fontWeight: 800, color: 'var(--color-navy)', letterSpacing: '0.04em' }}>
                    {step.duration}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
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
                <span>Tanpa komitmen awal</span>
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
    </div>
  );
}
