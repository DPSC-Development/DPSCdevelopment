import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export default function FloatingWhatsApp() {
  const handleClick = () => {
    const message = encodeURIComponent("Halo tim DPS'C! Saya tertarik untuk konsultasi pembuatan website.");
    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="floating-wa-wrap">
      <button
        onClick={handleClick}
        className="floating-wa-pill"
        title="Konsultasi Gratis via WhatsApp"
        aria-label="Konsultasi Gratis via WhatsApp"
      >
        {/* Fresh Green Circle with Crisp White Chat Icon + Notification Badge */}
        <span className="floating-wa-icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            <line x1="8.5" y1="10.5" x2="15.5" y2="10.5" />
            <line x1="8.5" y1="14" x2="13.5" y2="14" />
          </svg>
          <span className="floating-wa-badge" aria-hidden="true">
            1
          </span>
        </span>

        {/* Single Concise Label */}
        <span className="floating-wa-label">Konsultasi Gratis</span>

        {/* Subtle Action Arrow */}
        <span className="floating-wa-arrow" aria-hidden="true">
          <ArrowUpRight size={14} strokeWidth={2.5} />
        </span>
      </button>

      <style>{`
        .floating-wa-wrap {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 90;
          animation: wa-slide-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both;
        }
        @keyframes wa-slide-in {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0) scale(0.94);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .floating-wa-pill {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 5px 10px 5px 5px;
          background-color: #FFFFFF;
          border: 1.5px solid #22C55E;
          border-radius: 9999px;
          box-shadow: 0 10px 26px rgba(34, 197, 94, 0.16), 0 4px 12px rgba(12, 20, 26, 0.08);
          cursor: pointer;
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .floating-wa-pill:hover {
          transform: translateY(-2px);
          border-color: #16A34A;
          box-shadow: 0 12px 28px rgba(34, 197, 94, 0.24), 3px 3px 0 var(--color-lime);
        }
        .floating-wa-icon {
          position: relative;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #25D366 0%, #16A34A 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          animation: wa-online-pulse 2.4s infinite cubic-bezier(0.45, 0, 0.55, 1);
        }
        .floating-wa-badge {
          position: absolute;
          top: -3px;
          right: -3px;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background-color: #E13B3B;
          color: #FFFFFF;
          border: 2px solid #FFFFFF;
          font-family: var(--font-body);
          font-size: 0.66rem;
          font-weight: 800;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .floating-wa-label {
          font-family: var(--font-heading);
          font-size: 0.9rem;
          font-weight: 800;
          color: var(--color-navy);
          letter-spacing: -0.015em;
          white-space: nowrap;
        }
        .floating-wa-arrow {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          background-color: var(--color-lime-light);
          color: var(--color-navy);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background-color 0.15s ease, transform 0.2s ease;
        }
        .floating-wa-pill:hover .floating-wa-arrow {
          background-color: var(--color-lime);
          transform: translate(1px, -1px);
        }
        @keyframes wa-online-pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.45);
          }
          70% {
            box-shadow: 0 0 0 7px rgba(37, 211, 102, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
          }
        }
        @media (max-width: 480px) {
          .floating-wa-wrap {
            bottom: 16px;
            right: 16px;
          }
          .floating-wa-pill {
            gap: 8px;
            padding: 4px 8px 4px 4px;
          }
          .floating-wa-icon {
            width: 36px;
            height: 36px;
          }
          .floating-wa-badge {
            width: 16px;
            height: 16px;
            font-size: 0.6rem;
          }
          .floating-wa-label {
            font-size: 0.84rem;
          }
          .floating-wa-arrow {
            width: 24px;
            height: 24px;
          }
        }
      `}</style>
    </div>
  );
}
