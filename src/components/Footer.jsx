import React from 'react';
import { ArrowUp, MessageCircle, Mail } from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedinIcon } from './SocialIcons';
import { BRAND_INFO } from '../data/contentData';

export default function Footer({ onNavClick, onOpenPortfolio, onOpenArticles, onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=Halo%20tim%20DPS'C,%20saya%20ingin%20konsultasi.`, '_blank');
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-bg)',
        borderTop: '1px solid var(--color-border)',
        paddingTop: '4rem',
        paddingBottom: '2.5rem',
      }}
    >
      <div className="container">
        {/* Main Footer Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '3rem',
            marginBottom: '3.5rem',
          }}
        >
          {/* Column 1: Brand Info */}
          <div style={{ maxWidth: '360px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  backgroundColor: 'var(--color-lime)',
                  border: '1.5px solid var(--color-navy)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img src="/dpsc-logo-square.png" alt="DPS'C" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-navy)', letterSpacing: '-0.02em' }}>
                  DPS'C
                </span>
                <span className="geo-dot" />
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', lineHeight: 1.65, color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
              Mitra Pertumbuhan Digital & Web Development Cepat, Presisi, Terbuka. Menghadirkan solusi arsitektur digital berkinerja tinggi untuk ekosistem bisnis modern.
            </p>

            {/* Social Icons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <a
                href={BRAND_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-navy)',
                }}
                title="Instagram DPS'C"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href={BRAND_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-navy)',
                }}
                title="Facebook DPS'C"
              >
                <FacebookIcon size={16} />
              </a>

              <a
                href={BRAND_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-navy)',
                }}
                title="LinkedIn DPS'C"
              >
                <LinkedinIcon size={16} />
              </a>
            </div>
          </div>

          {/* Column 2: Navigasi Cepat */}
          <div>
            <h4 style={{ color: 'var(--color-navy)', fontSize: '0.78rem', fontWeight: 800, marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              NAVIGASI CEPAT
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.85rem' }}>
              <li>
                <button onClick={() => onNavClick('keunggulan')} style={{ color: 'var(--color-text-secondary)', textAlign: 'left' }}>
                  Keunggulan &amp; Alur Kerja
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('harga')} style={{ color: 'var(--color-text-secondary)', textAlign: 'left' }}>
                  Paket Pilihan Investasi
                </button>
              </li>
              <li>
                <button onClick={onOpenPortfolio} style={{ color: 'var(--color-navy)', fontWeight: 750, textAlign: 'left' }}>
                  Lihat Semua Portofolio
                </button>
              </li>
              <li>
                <button onClick={onOpenArticles} style={{ color: 'var(--color-text-secondary)', textAlign: 'left' }}>
                  Artikel &amp; Wawasan
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('tim')} style={{ color: 'var(--color-text-secondary)', textAlign: 'left' }}>
                  Tentang Tim DPS'C
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('kontak')} style={{ color: 'var(--color-text-secondary)', textAlign: 'left' }}>
                  Kontak & Konsultasi
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact matching reference */}
          <div>
            <h4 style={{ color: 'var(--color-navy)', fontSize: '0.78rem', fontWeight: 800, marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              DIRECT CONTACT
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
              <div>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  style={{
                    color: 'var(--color-navy)',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Mail size={16} />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.825rem', lineHeight: 1.5 }}>
                Tim teknis kami beroperasi dengan model remote-first, melayani klien di seluruh wilayah digital.
              </p>
            </div>

            <button
              onClick={handleWhatsApp}
              className="btn btn-dark"
              style={{ padding: '0.65rem 1.25rem', fontSize: '0.78rem' }}
            >
              <MessageCircle size={15} color="var(--color-lime)" />
              HUBUNGI VIA WHATSAPP
            </button>
          </div>
        </div>

        {/* Bottom Bar matching reference */}
        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: '1.75rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.75rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          <div>
            © {new Date().getFullYear()} DPS'C (DEVELOPMENT PER SECOND CREATOR). SELURUH HAK CIPTA DILINDUNGI.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button
              onClick={onOpenAdmin}
              style={{
                color: 'var(--color-text-muted)',
                fontSize: '0.72rem',
                fontWeight: 700,
              }}
            >
              ADMIN
            </button>
            <span>DIREKAYASA DENGAN PRESISI</span>
            <button
              onClick={scrollToTop}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: 'var(--color-navy)',
                fontWeight: 800,
                fontSize: '0.75rem',
              }}
            >
              KEMBALI KE ATAS
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
