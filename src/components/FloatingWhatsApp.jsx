import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleClick = () => {
    const message = encodeURIComponent("Halo tim DPS'C! Saya tertarik untuk konsultasi pembuatan website.");
    window.open(`https://wa.me/${BRAND_INFO.whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '8px',
      }}
    >
      {/* Friendly Bubble Tooltip */}
      {showTooltip && (
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-navy)',
            padding: '0.65rem 0.95rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            border: '1.5px solid var(--color-border)',
            maxWidth: '220px',
            fontSize: '0.8rem',
            lineHeight: 1.45,
            fontWeight: 600,
            position: 'relative',
            animation: 'fadeIn 0.3s ease',
          }}
        >
          <button
            onClick={() => setShowTooltip(false)}
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              color: 'var(--color-text-secondary)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '2px',
            }}
            aria-label="Tutup pesan"
          >
            <X size={13} />
          </button>
          👋 <span>Halo! Butuh konsultasi cepat? Chat tim DPS'C langsung di WhatsApp.</span>
        </div>
      )}

      {/* Pulsing Floating Button */}
      <button
        onClick={handleClick}
        className="pulse-wa"
        style={{
          width: '58px',
          height: '58px',
          borderRadius: '50%',
          backgroundColor: '#25D366',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.45)',
          border: '2px solid #FFFFFF',
          cursor: 'pointer',
          transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        title="Chat WhatsApp DPS'C"
        aria-label="Chat WhatsApp DPS'C"
      >
        <MessageCircle size={30} fill="#FFFFFF" color="#25D366" />
      </button>
    </div>
  );
}
