import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import HeroCanvas3D from './HeroCanvas3D';

export default function HeroSection({ onOpenPortfolio, onConsultClick }) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 900);
    };
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);
  return (
    <section id="hero" style={{ position: 'relative', overflow: 'hidden', paddingTop: '3.5rem', paddingBottom: '4.5rem' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '3rem',
            alignItems: 'center',
          }}
          className="hero-grid"
        >
          {/* Left Column: Copywriting, Buttons, & Stats */}
          <div>
            {/* Headline matching Reference Image */}
            <h1
              style={{
                fontSize: 'clamp(2.6rem, 5.2vw, 4.1rem)',
                fontWeight: 800,
                color: 'var(--color-navy)',
                lineHeight: 1.12,
                letterSpacing: '-0.035em',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
              }}
            >
              BANGUN SOLUSI<br />
              DIGITAL<br />
              <span className="highlight-lime" style={{ margin: '0.15rem 0' }}>
                PRESISI & CEPAT
              </span><br />
              BERSAMA DPS'C
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.65,
                marginBottom: '2.25rem',
                maxWidth: '540px',
              }}
            >
              Pengembang website modern untuk organisasi kampus, UMKM, dan instansi. Transparansi progres real-time, fleksibel, dan berorientasi hasil nyata.
            </p>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                alignItems: 'center',
              }}
            >
              <button
                onClick={onConsultClick}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.75rem', fontSize: '0.925rem' }}
              >
                KONSULTASI GRATIS
                <ArrowRight size={17} />
              </button>

              <button
                onClick={onOpenPortfolio}
                className="btn btn-outline"
                style={{ padding: '0.85rem 1.65rem', fontSize: '0.925rem' }}
              >
                LIHAT SEMUA PORTOFOLIO
              </button>
            </div>
          </div>

          {/* Right Column: Reference Frame with 3D Animated Content (Hanya tampil di Desktop / bukan HP) */}
          <div className="hero-visual-col" style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxWidth: '480px',
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-frame)',
                padding: '1.25rem',
                position: 'relative',
              }}
            >
              {/* Top Frame Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                  paddingBottom: '0.75rem',
                  borderBottom: '1px solid var(--color-border)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--color-navy)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: 'var(--color-lime)', display: 'inline-block' }} />
                  <span style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.04em' }}>
                    DPSC TECHNICAL CORE v1.0
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '0.68rem',
                    padding: '0.2rem 0.55rem',
                    backgroundColor: 'var(--color-surface-soft)',
                    borderRadius: 'var(--radius-xs)',
                    color: 'var(--color-text-secondary)',
                    letterSpacing: '0.04em',
                  }}
                >
                  THREE.JS ENGINE
                </span>
              </div>

              {/* Central Box with Lime Background & Moving 3D Object */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1 / 1',
                  backgroundColor: 'var(--color-lime)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(12, 20, 26, 0.1)',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* 3D Moving Canvas (Hanya dimuat jika dibuka di Desktop / bukan HP) */}
                {isDesktop && <HeroCanvas3D />}

                {/* Subtle Interactive Instruction Tag */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '10px',
                    backgroundColor: 'rgba(12, 20, 26, 0.85)',
                    backdropFilter: 'blur(4px)',
                    color: '#FFFFFF',
                    padding: '0.25rem 0.6rem',
                    borderRadius: 'var(--radius-xs)',
                    fontSize: '0.68rem',
                    fontWeight: 650,
                    pointerEvents: 'none',
                  }}
                >
                  DRAG / HOVER 3D
                </div>
              </div>

              {/* Bottom Frame Bar: Progress & Tech Meta */}
              <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem', fontSize: '0.72rem', fontWeight: 700, color: 'var(--color-navy)' }}>
                  <span>DEVELOPMENT PER SECOND CREATOR</span>
                  <span style={{ color: 'var(--color-text-secondary)' }}>98.4% PROGRES</span>
                </div>

                {/* Mini Progress Track */}
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    backgroundColor: 'var(--color-surface-soft)',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: '98.4%',
                      height: '100%',
                      backgroundColor: 'var(--color-navy)',
                      borderRadius: '3px',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* Sembunyikan elemen visual bergerak di HP (< 900px) */
        .hero-visual-col {
          display: none !important;
        }

        @media (min-width: 900px) {
          .hero-grid {
            grid-template-columns: 1.15fr 0.85fr !important;
          }
          .hero-visual-col {
            display: flex !important;
          }
        }
      `}</style>
    </section>
  );
}
