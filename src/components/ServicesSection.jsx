import React from 'react';
import { ArrowRight, Layout, Globe, Database, RefreshCw } from 'lucide-react';

export default function ServicesSection({ onSelectService }) {
  const servicesList = [
    {
      id: 'landing-page',
      tag: '3-7 HARI KERJA',
      title: 'LANDING PAGE & KONVERSI CEPAT',
      desc: 'Fokus pada satu aksi. Cocok untuk peluncuran produk baru, promosi event kampus, atau pendaftaran program UMKM. Dirancang untuk kecepatan baca dan tingkat konversi tinggi.',
      badges: ['RESPONSIF MOBILE', 'DIRECT CHAT INTEGRATION', 'TRACKING PIXEL'],
    },
    {
      id: 'company-profile',
      tag: '7-14 HARI KERJA',
      title: 'COMPANY PROFILE MODERN & INSTANSI',
      desc: 'Bangun citra kredibilitas tinggi untuk kemitraan, proposal tender, dan kepercayaan publik. Struktur informasi rapi, representatif, dan mudah dikelola tanpa repot.',
      badges: ['STRUKTUR PROFESIONAL', 'SEO FOUNDATION READY', 'KATALOG DOKUMEN'],
    },
    {
      id: 'custom-system',
      tag: 'OPERASIONAL BISNIS',
      title: 'SISTEM PEMESANAN & INVENTORY RINGAN',
      desc: 'Ubah proses manual menjadi sistem rapi. Cocok untuk UMKM aktif dengan katalog produk, formulir pemesanan berantai, dan kalkulator estimasi biaya otomatis.',
      badges: ['DATABASE TERINTEGRASI', 'FORM VALIDASI KETAT', 'ADMIN CONTROL'],
    },
    {
      id: 'rebranding-digital',
      tag: 'TRANSFORMASI TOTAL',
      title: 'REBRANDING DIGITAL & WEB MODERN',
      desc: 'Punya website lama yang lambat dan jadul? Kami rombak total menjadi antarmuka modern yang responsif di smartphone, cepat, dan sesuai standar web masa kini.',
      badges: ['AUDIT UI/UX LENGKAP', 'SPEED BOOST OPTIMIZATION', 'MODERN TECH STACK'],
    },
  ];

  return (
    <section id="layanan" className="section-padding" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ maxWidth: '680px', marginBottom: '3.5rem' }}>
          <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
            <span>PILIHAN SPESIALISASI</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.75rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15, marginBottom: '0.85rem' }}>
            LAYANAN SPESIFIK UNTUK PERTUMBUHAN ANDA
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
            Fokus pada apa yang penting. Solusi yang dirancang untuk mengatasi hambatan digital paling mendesak bagi lembaga dan bisnis Anda.
          </p>
        </div>

        {/* 4 Cards Grid (2 x 2) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {servicesList.map((srv) => (
            <div
              key={srv.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '2rem',
                border: '1.5px solid var(--color-border)',
                backgroundColor: 'var(--color-bg)',
              }}
            >
              <div>
                {/* Header card with tag */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-navy)',
                    }}
                  >
                    {srv.id === 'landing-page' && <Layout size={20} />}
                    {srv.id === 'company-profile' && <Globe size={20} />}
                    {srv.id === 'custom-system' && <Database size={20} />}
                    {srv.id === 'rebranding-digital' && <RefreshCw size={20} />}
                  </div>

                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 750,
                      padding: '0.2rem 0.6rem',
                      backgroundColor: 'var(--color-surface)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-xs)',
                      color: 'var(--color-navy)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {srv.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.2rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                  {srv.title}
                </h3>

                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                  {srv.desc}
                </p>

                {/* Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.75rem' }}>
                  {srv.badges.map((b, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        padding: '0.2rem 0.55rem',
                        backgroundColor: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-xs)',
                        color: 'var(--color-text-secondary)',
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom CTA Link */}
              <button
                onClick={() => onSelectService(srv.title)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--color-border)',
                  color: 'var(--color-navy)',
                  fontWeight: 750,
                  fontSize: '0.85rem',
                  letterSpacing: '0.02em',
                }}
              >
                <span>PILIH LAYANAN</span>
                <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
