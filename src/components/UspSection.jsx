import React from 'react';
import { Eye, Users, Zap, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function UspSection({ onConsultClick }) {
  const uspCards = [
    {
      icon: <Eye size={22} />,
      title: 'TRANSPARANSI PROGRES REAL-TIME',
      desc: 'Akses visibilitas penuh di setiap tahap melalui staging link dan pengelolaan kebutuhan fitur yang jelas. Tidak perlu lagi cemas menebak progres sudah sampai mana.',
      metaLeft: 'STAGING AKSES: REAL-TIME',
      metaRight: 'KONTROL FITUR: PENUH',
    },
    {
      icon: <Users size={22} />,
      title: 'KOLABORASI FLEKSIBEL & PERSONAL',
      desc: 'Pendekatan santai namun profesional tanpa birokrasi kaku. Diskusi langsung bersama tim eksekutor agar solusi web adaptif mengikuti kebutuhan dan anggaran Anda.',
      metaLeft: 'KOMUNIKASI: DIRECT TIM',
      metaRight: 'PENDEKATAN: ADAPTIF',
    },
    {
      icon: <Zap size={22} />,
      title: 'KUALITAS KODE & KETEPATAN WAKTU',
      desc: 'Komitmen tinggi pada standar teknis modern: loading ringan (Lighthouse ≥90), responsif di segala layar, struktur kode bersih, dan rilis tepat waktu.',
      metaLeft: 'LIGHTHOUSE: ≥90',
      metaRight: 'DEADLINE: TERUKUR',
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'KONSULTASI SANTAI',
      desc: 'Bahas tujuan, fitur prioritas, dan estimasi biaya secara terbuka tanpa komitmen awal.',
    },
    {
      step: '02',
      title: 'DESAIN & STAGING LINK',
      desc: 'Pantau langsung perkembangan tampilan dan fungsionalitas website secara real-time.',
    },
    {
      step: '03',
      title: 'REVIEW & REVISI FLEKSIBEL',
      desc: 'Uji coba bersama dan penyesuaian langsung hingga seluruh alur dan detail terasa pas.',
    },
    {
      step: '04',
      title: 'RILIS & PENDAMPINGAN',
      desc: 'Setup domain, deploy cepat dan aman, serta garansi pemeliharaan pasca-peluncuran.',
    },
  ];

  return (
    <section
      id="keunggulan"
      className="section-padding"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div className="container">
        {/* Header Grid: Left Headline, Right Context */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3.25rem',
          }}
        >
          <Reveal style={{ maxWidth: '580px' }}>
            <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
              <span>NILAI &amp; KEUNGGULAN UTAMA</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 2.75rem)',
                color: 'var(--color-navy)',
                textTransform: 'uppercase',
                lineHeight: 1.15,
              }}
            >
              REKAYASA WEB TRANSPARAN TANPA BASA-BASI
            </h2>
          </Reveal>

          <Reveal delay={100} style={{ maxWidth: '450px' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.65 }}>
              Dirancang khusus untuk organisasi kampus, UMKM, instansi, hingga personal — menjawab kekhawatiran soal progres yang buram, komunikasi kaku, atau hasil tidak tepat sasaran.
            </p>
          </Reveal>
        </div>

        {/* 3 Value & USP Cards */}
        <div
          className="usp-cards-grid"
          style={{
            display: 'grid',
            gap: '1.75rem',
            marginBottom: '2.25rem',
          }}
        >
          {uspCards.map((card, idx) => (
            <Reveal key={card.title} delay={idx * 95} style={{ height: '100%' }}>
              <div
                className="card"
                style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--color-bg)',
                  border: '1.5px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '2rem 1.75rem',
                }}
              >
                <div>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--color-lime)',
                      border: '1.5px solid var(--color-navy)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-navy)',
                      marginBottom: '1.5rem',
                    }}
                  >
                    {card.icon}
                  </div>

                  <h3
                    style={{
                      fontSize: '1.2rem',
                      color: 'var(--color-navy)',
                      marginBottom: '0.75rem',
                      textTransform: 'uppercase',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {card.title}
                  </h3>

                  <p
                    style={{
                      color: 'var(--color-text-secondary)',
                      fontSize: '0.92rem',
                      lineHeight: 1.62,
                      marginBottom: '1.85rem',
                    }}
                  >
                    {card.desc}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.72rem',
                    fontWeight: 750,
                    color: 'var(--color-text-secondary)',
                    letterSpacing: '0.04em',
                  }}
                >
                  <span>{card.metaLeft}</span>
                  <span style={{ color: 'var(--color-navy)' }}>{card.metaRight}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom Horizontal Strip: 4-Step Transparent Workflow */}
        <Reveal delay={120}>
          <div
            style={{
              backgroundColor: 'var(--color-navy)',
              borderRadius: 'var(--radius-md)',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              color: '#FFFFFF',
            }}
          >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              paddingBottom: '1.25rem',
              marginBottom: '1.5rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '2px',
                  backgroundColor: 'var(--color-lime)',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  color: 'var(--color-lime)',
                  textTransform: 'uppercase',
                }}
              >
                ALUR PENGERJAAN TERUKUR — DARI IDE HINGGA RILIS
              </span>
            </div>

            <button
              onClick={onConsultClick}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.76rem',
                fontWeight: 800,
                letterSpacing: '0.04em',
                color: '#FFFFFF',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-lime)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#FFFFFF';
              }}
            >
              <span>MULAI DARI KONSULTASI GRATIS</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div
            className="usp-workflow-grid"
            style={{
              display: 'grid',
              gap: '1.5rem',
            }}
          >
            {workflowSteps.map((item) => (
              <div key={item.step} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.18rem 0.5rem',
                      borderRadius: 'var(--radius-xs)',
                      backgroundColor: 'var(--color-lime)',
                      color: 'var(--color-navy)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      flexShrink: 0,
                    }}
                  >
                    {item.step}
                  </span>
                  <h4
                    style={{
                      color: '#FFFFFF',
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      letterSpacing: '0.01em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.title}
                  </h4>
                </div>
                <p style={{ fontSize: '0.825rem', color: '#CBD5E1', lineHeight: 1.55 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          </div>
        </Reveal>
      </div>

      <style>{`
        .usp-cards-grid {
          grid-template-columns: 1fr;
        }
        .usp-workflow-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 600px) {
          .usp-workflow-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 960px) {
          .usp-cards-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .usp-workflow-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
