import React from 'react';
import { Eye, Users, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

export default function UspSection({ onConsultClick }) {
  const uspCards = [
    {
      icon: <Eye size={22} />,
      title: 'TRANSPARANSI REAL-TIME',
      desc: "Progres terpantau langsung via staging link. Tidak ada lagi rasa cemas bertanya 'sudah sampai mana', update berkala transparan.",
      metaLeft: 'STAGING AKSES: AKTIF',
      metaRight: 'REVISI: FLEKSIBEL',
    },
    {
      icon: <Users size={22} />,
      title: 'PENDEKATAN FLEKSIBEL',
      desc: 'Bebas birokrasi kaku. Diskusi santai langsung dengan tim developer, penyesuaian fitur fleksibel sesuai kebutuhan & anggaran Anda.',
      metaLeft: 'RESPON: LANGSUNG',
      metaRight: 'DEV: DIRECT CHAT',
    },
    {
      icon: <Zap size={22} />,
      title: 'PERFORMA & STRUKTUR BERSIH',
      desc: 'Standar industri. Skor Google Lighthouse tinggi (≥90), ramah smartphone, kode terstruktur, dan siap dikembangkan lebih jauh tanpa batas.',
      metaLeft: 'LIGHTHOUSE: ≥90',
      metaRight: 'SEO: OPTIMIZED',
    },
  ];

  return (
    <section id="usp" className="section-padding" style={{ backgroundColor: 'var(--color-bg)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
      <div className="container">
        {/* Header Grid: Left Headline, Right Text + Button */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '2rem',
            marginBottom: '3.5rem',
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <div className="section-tag" style={{ marginBottom: '0.75rem' }}>
              <span>KENAPA KAMI BERBEDA</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', color: 'var(--color-navy)', textTransform: 'uppercase', lineHeight: 1.15 }}>
              STANDAR BARU REKAYASA WEB TANPA BASA-BASI
            </h2>
          </div>

          <div style={{ maxWidth: '440px', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Paham kekhawatiran Anda saat memakai jasa web baru: progres tidak jelas, hasil melenceng, atau harga tak masuk akal. Kami membalik semua itu.
            </p>
            <button
              onClick={onConsultClick}
              className="btn btn-dark"
              style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
            >
              🚀 KONSULTASI SEKARANG
            </button>
          </div>
        </div>

        {/* 3 Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {uspCards.map((card, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: 'var(--color-surface)',
                border: '1.5px solid var(--color-border)',
                padding: '2rem 1.75rem',
              }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    backgroundColor: 'var(--color-surface-soft)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-navy)',
                    marginBottom: '1.5rem',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  {card.icon}
                </div>

                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-navy)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                  {card.title}
                </h3>

                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, marginBottom: '2rem' }}>
                  {card.desc}
                </p>
              </div>

              {/* Bottom Meta Row */}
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
          ))}
        </div>
      </div>
    </section>
  );
}
