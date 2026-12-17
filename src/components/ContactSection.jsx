import React from 'react';
import { Check, ArrowRight, MessageCircle, Mail } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';
import Reveal from './Reveal';

export default function ContactSection({ prefilledPackage, prefilledProject }) {
  const handleDirectWhatsApp = () => {
    let text = "Halo tim DPS'C, saya ingin konsultasi mengenai pembuatan website.";
    if (prefilledPackage) {
      text = `Halo tim DPS'C, saya tertarik konsultasi mengenai paket "${prefilledPackage}".`;
    } else if (prefilledProject) {
      text = `Halo tim DPS'C, saya tertarik dengan portofolio "${prefilledProject}" dan ingin membuat website serupa.`;
    }
    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleDirectEmail = () => {
    let subject = "Konsultasi Pembuatan Website - DPS'C";
    let body = "Halo tim DPS'C,\n\nSaya ingin mendiskusikan kebutuhan website kami.";
    if (prefilledPackage) {
      subject = `Tanya Paket ${prefilledPackage} - DPS'C`;
    } else if (prefilledProject) {
      subject = `Tanya Portofolio ${prefilledProject} - DPS'C`;
    }
    window.open(`mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
  };

  return (
    <section id="kontak" className="section-padding" style={{ backgroundColor: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3.5rem',
            alignItems: 'center',
          }}
          className="contact-layout"
        >
          {/* Left Column: Headline, Benefits */}
          <Reveal>
            <div>
              <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
                <span>LANGKAH AWAL</span>
              </div>
              <h2 style={{ fontSize: 'clamp(2.1rem, 4vw, 3rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15, marginBottom: '1.25rem' }}>
                MULAI DISKUSI PROYEK ANDA HARI INI
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.02rem', lineHeight: 1.65, marginBottom: '2rem', maxWidth: '540px' }}>
                Langkah pertama tidak harus rumit. Konsultasikan ide atau kendala web Anda secara gratis. Tim DPS'C siap berdiskusi langsung, memberikan estimasi biaya transparan, dan timeline pengerjaan yang jelas.
              </p>

              {/* 3 Benefits with Lime Check Icon */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: 'var(--color-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', flexShrink: 0 }}>
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: '0.925rem', fontWeight: 650, color: 'var(--color-navy)' }}>
                    Respon cepat dalam maksimal 1x24 jam kerja
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: 'var(--color-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', flexShrink: 0 }}>
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: '0.925rem', fontWeight: 650, color: 'var(--color-navy)' }}>
                    Bebas konsultasi santai langsung bersama tim developer &amp; PM
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{ width: '22px', height: '22px', borderRadius: '4px', backgroundColor: 'var(--color-lime)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-navy)', flexShrink: 0 }}>
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span style={{ fontSize: '0.925rem', fontWeight: 650, color: 'var(--color-navy)' }}>
                    Penawaran transparan tanpa komitmen awal mengikat
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Direct Contact Action Cards (No Brief Form) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* WhatsApp Card */}
            <Reveal delay={100}>
              <div
                className="card"
                style={{
                  backgroundColor: 'var(--color-navy)',
                  borderRadius: 'var(--radius-md)',
                  padding: '2.25rem',
                  color: '#FFFFFF',
                  boxShadow: 'var(--shadow-frame)',
                }}
              >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--color-lime)',
                    color: 'var(--color-navy)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <MessageCircle size={22} />
                </div>
                <h3 style={{ fontSize: '1.25rem', textTransform: 'uppercase', color: '#FFFFFF' }}>
                  KONSULTASI CEPAT VIA WHATSAPP
                </h3>
              </div>

              <p style={{ fontSize: '0.9rem', color: '#94A3B8', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                Langsung terhubung dengan developer dan project manager DPS'C. Diskusikan ide, kebutuhan fitur, estimasi budget, atau jadwal pengerjaan secara santai.
              </p>

              {(prefilledPackage || prefilledProject) && (
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    borderRadius: 'var(--radius-xs)',
                    padding: '0.65rem 0.95rem',
                    marginBottom: '1.25rem',
                    fontSize: '0.825rem',
                    color: 'var(--color-lime)',
                  }}
                >
                  <strong>Pilihan Anda:</strong> {prefilledPackage || prefilledProject}
                </div>
              )}

              <button
                onClick={handleDirectWhatsApp}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.9rem 1rem',
                  fontSize: 'clamp(0.78rem, 2.6vw, 0.9rem)',
                  letterSpacing: '0.03em',
                  flexWrap: 'wrap',
                  textAlign: 'center',
                }}
              >
                <MessageCircle size={18} style={{ flexShrink: 0 }} />
                <span>CHAT WHATSAPP SEKARANG ({BRAND_INFO.whatsappDisplay})</span>
              </button>
              </div>
            </Reveal>

            {/* Email Box */}
            <Reveal delay={180}>
              <div
                className="card"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <Mail size={16} color="var(--color-navy)" />
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--color-navy)', textTransform: 'uppercase' }}>
                      KIRIM PENAWARAN / TOR VIA EMAIL
                    </span>
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    {BRAND_INFO.email}
                  </span>
                </div>

                <button
                  onClick={handleDirectEmail}
                  className="btn btn-outline"
                  style={{ padding: '0.65rem 1.25rem', fontSize: '0.825rem' }}
                >
                  KIRIM EMAIL
                  <ArrowRight size={15} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 960px) {
          .contact-layout {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
}
