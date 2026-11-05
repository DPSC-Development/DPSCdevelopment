import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export default function FloatingWhatsApp() {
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
      }}
    >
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
