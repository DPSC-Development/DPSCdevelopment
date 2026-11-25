import React from 'react';
import { Check, ArrowRight, Lightbulb, Code2, ShieldCheck, TrendingUp } from 'lucide-react';
import Reveal from './Reveal';

export default function PricingSection({ onSelectPackage }) {
  const packages = [
    {
      id: 'landing-page',
      category: 'STARTER / EVENT & PROMOSI',
      name: 'Paket Landing Page',
      desc: 'Website satu halaman terfokus & berkonversi tinggi, cocok untuk promosi produk, event, launching, atau UMKM yang ingin langsung menerima pesanan.',
      price: 'Rp 700.000',
      period: '/proyek',
      features: [
        '1 Halaman Web Responsif & Cepat',
        'Hosting Aktif Selama 1 Tahun',
        'Domain (.my.id / .biz.id) Selama 1 Tahun',
        'Custom UI/UX Design (Bukan Template Pasaran)',
        'Integrasi Tombol WhatsApp & Form Kontak',
        'Setup Lengkap & Siap Pakai Hingga Live',
      ],
      highlight: false,
      btnText: 'PILIH PAKET LANDING PAGE',
    },
    {
      id: 'company-profile',
      category: 'PRO / BISNIS & INSTANSI',
      name: 'Paket Company Profile',
      desc: 'Website representatif 5 halaman untuk membangun kredibilitas bisnis, dilengkapi panel admin mandiri, database, dan garansi maintenance 1 tahun.',
      price: 'Rp 2.000.000',
      period: '/proyek',
      features: [
        '5 Halaman Web Lengkap & Interaktif',
        '1 Halaman Admin (Dashboard Kelola Konten)',
        'Domain (.my.id / .biz.id) Selama 1 Tahun',
        'Cloud Hosting Andal Selama 1 Tahun',
        'Maintenance Sistem Penuh Selama 1 Tahun',
        'Database Terintegrasi + File Data Object',
        'Custom Design Eksklusif & SEO-Friendly',
      ],
      highlight: true,
      btnText: 'PILIH PAKET COMPANY PROFILE',
    },
    {
      id: 'custom',
      category: 'SISTEM KHUSUS & WEB APP',
      name: 'Paket Custom',
      desc: 'Sistem web tailor-made sesuai kebutuhan unik bisnis Anda. Sudah mencakup fondasi Paket Company Profile dengan fleksibilitas fitur tanpa batas.',
      price: 'Start Rp 2.000.000',
      period: '- Your Price',
      features: [
        'Minimum Paket Company Profile Lengkap',
        '1 Halaman Admin / Dashboard Kustom',
        'Domain (.my.id / .biz.id) + Hosting 1 Tahun',
        'Maintenance Sistem Penuh 1 Tahun',
        'Custom Feature & Desain Sesuai Alur Bisnis Anda',
        'Rate Frontend Feature: Rp 30.000 / jam',
        'Rate Backend Feature: Rp 50.000 / jam',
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
              PAKET INVESTASI RESMI DPS'C
            </h2>
            <p className="section-description">
              Transparan tanpa biaya tersembunyi. Dari landing page cepat, company profile profesional lengkap dengan panel admin & database, hingga sistem custom berskala besar.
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
            marginBottom: '2.5rem',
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
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.95rem', fontWeight: 800, color: 'var(--color-navy)' }}>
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
                    FITUR SUDAH TERMASUK:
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

        {/* Additional Transparent Rates & Services */}
        <Reveal delay={110}>
          <div
            style={{
              backgroundColor: 'var(--color-surface)',
              border: '1.5px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              padding: '2rem 1.75rem',
              marginBottom: '2rem',
            }}
          >
            <div style={{ marginBottom: '1.35rem' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--color-navy)', letterSpacing: '-0.01em', margin: 0, textTransform: 'uppercase' }}>
                Ketentuan Tambahan & Layanan Pendukung (Transparan)
              </h3>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.35rem',
              }}
            >
              {/* Col 1: Custom Feature Rate */}
              <div
                style={{
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-bg)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <Code2 size={18} color="var(--color-navy)" />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                    Estimasi Fitur Kustom
                  </span>
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '0.35rem', lineHeight: 1.4 }}>
                  Frontend Rp 30.000/jam <br />
                  Backend Rp 50.000/jam
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  Custom feature akan menambahkan harga awal paket, dihitung transparan berdasarkan estimasi waktu pengerjaan sebelum proyek dimulai.
                </p>
              </div>

              {/* Col 2: Maintenance Renewal */}
              <div
                style={{
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-bg)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <ShieldCheck size={18} color="var(--color-navy)" />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                    Biaya Maintenance Lanjutan
                  </span>
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '0.35rem', lineHeight: 1.4 }}>
                  Rp 150.000 + Biaya Domain & Hosting
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  Harga maintenance perpanjangan tahun berikutnya, mencakup pemeliharaan keamanan, update sistem, dan monitoring server.
                </p>
              </div>

              {/* Col 3: Ads Subscription */}
              <div
                style={{
                  padding: '1.25rem',
                  backgroundColor: 'var(--color-bg)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <TrendingUp size={18} color="var(--color-navy)" />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                    Langganan Kelola Iklan (Ads)
                  </span>
                </div>
                <div style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--color-navy)', marginBottom: '0.35rem', lineHeight: 1.4 }}>
                  Rp 75.000 / bulan
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  Setup dan optimasi kampanye iklan digital (Google Ads / Meta Ads) agar website Anda langsung menjangkau calon pelanggan.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Bottom banner note */}
        <Reveal delay={140}>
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
                Perlu fitur khusus di luar paket atau ingin kalkulasi anggaran spesifik? Kami siap berdiskusi langsung.
              </span>
            </div>

            <button
              onClick={() => onSelectPackage('Konsultasi Custom Scope')}
              style={{
                fontWeight: 750,
                fontSize: '0.85rem',
                color: 'var(--color-navy)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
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
