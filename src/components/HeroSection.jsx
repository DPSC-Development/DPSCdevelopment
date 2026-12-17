import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function HeroSection({ onOpenPortfolio, onConsultClick }) {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'var(--color-bg)',
        borderBottom: '1px solid var(--color-border)',
        paddingTop: 'clamp(4.5rem, 8.5vw, 6.75rem)',
        paddingBottom: 'clamp(4.5rem, 8.5vw, 6.75rem)',
      }}
    >
      {/* Architectural Grid Background with Soft Radial Fade */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(12, 20, 26, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(12, 20, 26, 0.045) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, #000 35%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Subtle Ambient Lime Glow Behind Centerpiece */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -52%)',
          width: 'min(680px, 90vw)',
          height: '320px',
          background: 'radial-gradient(circle, rgba(217, 218, 22, 0.14) 0%, rgba(217, 218, 22, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            maxWidth: '880px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          {/* Centered Headline */}
          <Reveal delay={0}>
            <h1
              style={{
                fontSize: 'clamp(1.75rem, 5.2vw, 4.15rem)',
                fontWeight: 800,
                color: 'var(--color-navy)',
                lineHeight: 1.2,
                letterSpacing: '-0.035em',
                marginBottom: '1.5rem',
                textTransform: 'uppercase',
              }}
            >
              BANGUN SOLUSI DIGITAL
              <br />
              <span
                className="highlight-lime"
                style={{
                  margin: '0.22rem 0.15rem',
                  padding: '0.08em 0.42em',
                  border: '2px solid var(--color-navy)',
                  boxShadow: '4px 4px 0 var(--color-navy)',
                }}
              >
                PRESISI &amp; CEPAT
              </span>
              <br />
              BERSAMA DPS'C
            </h1>
          </Reveal>

          {/* Centered Subtitle */}
          <Reveal delay={90}>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.125rem)',
                color: 'var(--color-text-secondary)',
                lineHeight: 1.7,
                margin: '0 auto 2.5rem auto',
                maxWidth: '600px',
              }}
            >
              Pengembang website modern untuk organisasi kampus, UMKM, dan instansi. Transparansi progres real-time, fleksibel, dan berorientasi hasil nyata.
            </p>
          </Reveal>

          {/* Centered Action Buttons */}
          <Reveal delay={170}>
            <div
              className="hero-actions"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <button
                onClick={onConsultClick}
                className="btn btn-primary"
                style={{ padding: '0.9rem 1.85rem', fontSize: '0.95rem' }}
              >
                <span>KONSULTASI GRATIS</span>
                <ArrowRight size={17} />
              </button>

              <button
                onClick={onOpenPortfolio}
                className="btn btn-outline"
                style={{
                  padding: '0.9rem 1.75rem',
                  fontSize: '0.95rem',
                  borderColor: 'var(--color-navy)',
                }}
              >
                LIHAT SEMUA PORTOFOLIO
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        @media (max-width: 520px) {
          .hero-actions {
            flex-direction: column;
            width: 100%;
          }
          .hero-actions .btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
