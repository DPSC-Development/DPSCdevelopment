import React from 'react';
import { Check, ArrowRight, Lightbulb } from 'lucide-react';
import Reveal from './Reveal';

export default function PricingSection({ onSelectPackage }) {
  const packages = [
    {
      id: 'starter',
      category: 'ORGANISASI MAHASISWA',
      name: 'STARTER / EVENT KAMPUS',
      desc: 'Website acara kampus, seminar, pendaftaran delegasi, atau profil organisasi dengan deadline ketat.',
      price: 'Rp 499.000',
      period: '/proyek',
      features: [
        '1 Halaman Landing Page Acara / Himpunan',
        'Formulir Online Terintegrasi (Email / Sheet)',
        'Tampilan Responsif Smartphone / Desktop',
        'Garansi Revisi Fleksibel Hingga Rilis',
        'Waktu Pengerjaan Kilat 3-5 Hari Kerja',
      ],
      highlight: false,
      btnText: 'PILIH PAKET KAMPUS',
    },
    {
      id: 'business',
      category: 'UMKM & BISNIS RINTISAN',
      name: 'BUSINESS GROWTH',
      desc: 'Website representatif berstandar industri dengan halaman interaktif lengkap untuk meningkatkan kredibilitas klien dan investor.',
      price: 'Rp 1.250.000',
      period: '/proyek',
      features: [
        'Semua fitur Paket Starter Kampus',
        'Hingga 3-5 Section/Halaman Custom',
        'Katalog Produk & Direct Order WhatsApp',
        'Optimasi SEO Dasar Google Search',
        'Setup Domain Bisnis & Hosting Cepat',
        'Garansi Maintenance 1 Bulan Penuh',
      ],
      highlight: true,
      btnText: 'PILIH PAKET BISNIS',
    },
    {
      id: 'enterprise',
      category: 'SISTEM & KORPORAT',
      name: 'ENTERPRISE & INSTANSI',
      desc: 'Company profile resmi, sistem pemesanan kustom, atau portal informasi publik dengan standar keamanan ketat.',
      price: 'Mulai Rp 2.499.000+',
      period: '/proyek',
      features: [
        'Semua fitur Paket Business Growth',
        'Arsitektur Web App / Database Terintegrasi',
        'Dashboard Manajemen & Admin Sederhana',
        'Keamanan Data & Sanitasi Input Ketat',
        'Dokumentasi Teknis & Panduan Pemakaian',
        'Dedicated Support & Pendampingan 3 Bulan',
      ],
      highlight: false,
      btnText: 'KONSULTASIKAN KEBUTUHAN',
    },
  ];

  return (
    <section id="harga" className="section-padding" style={{ backgroundColor: 'var(--color-bg)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        {/* Section Header */}
        <Reveal>
          <div className="section-header">
            <div className="section-tag">
              <span>PILIHAN PAKET INVESTASI</span>
            </div>
            <h2 className="section-title">
              PAKET INVESTASI FLEKSIBEL SESUAI KEBUTUHAN ANDA
            </h2>
            <p className="section-description">
              Transparan tanpa biaya tersembunyi. Didesain pas untuk anggaran organisasi kampus, UMKM bertumbuh, hingga institusi resmi.
            </p>
          </div>
        </Reveal>

        {/* 3 Pricing Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            alignItems: 'stretch',
            marginBottom: '3rem',
          }}
        >
          {packages.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 95} style={{ height: '100%' }}>
              <div
                className="card"
                style={{
                  position: 'relative',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '2.25rem 2rem',
                  backgroundColor: 'var(--color-surface)',
                  border: pkg.highlight ? '2.5px solid var(--color-navy)' : '1px solid var(--color-border)',
                  boxShadow: pkg.highlight ? 'var(--shadow-lg)' : 'none',
                }}
              >
              <div>
                {/* Popular Pill */}
                {pkg.highlight && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '-13px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      backgroundColor: 'var(--color-lime)',
                      color: 'var(--color-navy)',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.95rem',
                      borderRadius: 'var(--radius-xs)',
                      letterSpacing: '0.04em',
                      border: '1.5px solid var(--color-navy)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    PALING BANYAK DIPILIH
                  </div>
                )}

                {/* Subtitle tag */}
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 750,
                    color: 'var(--color-text-secondary)',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '0.45rem',
                  }}
                >
                  {pkg.category}
                </span>

                <h3 style={{ fontSize: '1.35rem', color: 'var(--color-navy)', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                  {pkg.name}
                </h3>

                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, marginBottom: '1.5rem', minHeight: '52px' }}>
                  {pkg.desc}
                </p>

                {/* Price Display */}
                <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--color-border)', marginBottom: '1.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2.1rem', fontWeight: 800, color: 'var(--color-navy)' }}>
                      {pkg.price}
                    </span>
                    <span style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                      {pkg.period}
                    </span>
                  </div>
                </div>

                {/* Features Checklist */}
                <div style={{ marginBottom: '2.25rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--color-navy)', display: 'block', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    FITUR UTAMA:
                  </span>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {pkg.features.map((feat, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.86rem', color: 'var(--color-text-primary)' }}>
                        <div style={{ marginTop: '2px', color: 'var(--color-navy)', flexShrink: 0 }}>
                          <Check size={16} strokeWidth={2.8} />
                        </div>
                        <span style={{ lineHeight: 1.45 }}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectPackage(pkg.name)}
                className={`btn ${pkg.highlight ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', padding: '0.85rem', fontSize: '0.875rem' }}
              >
                {pkg.btnText}
              </button>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom banner note */}
        <Reveal delay={120}>
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.75rem',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Lightbulb size={20} color="var(--color-navy)" />
              <span style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                Perlu fitur khusus di luar paket? Kami siap berdiskusi menyesuaikan kebutuhan spesifik dan anggaran Anda.
              </span>
            </div>

            <button
              onClick={() => onSelectPackage('Konsultasi Custom Quote')}
              style={{
                fontWeight: 750,
                fontSize: '0.85rem',
                color: 'var(--color-navy)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              <span>KONSULTASI CUSTOM QUOTE</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
