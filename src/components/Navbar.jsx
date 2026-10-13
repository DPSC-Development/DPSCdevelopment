import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export default function Navbar({ activePage, setActivePage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'LAYANAN', id: 'layanan', page: 'home' },
    { label: 'PAKET HARGA', id: 'harga', page: 'home' },
    { label: 'KEUNGGULAN', id: 'usp', page: 'home' },
    { label: 'TENTANG KAMI', id: 'tim', page: 'home' },
    { label: 'PORTOFOLIO', id: 'portfolio-dedicated', page: 'portfolio' },
    { label: 'KONTAK', id: 'kontak', page: 'home' },
  ];

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);

    if (link.page === 'portfolio') {
      setActivePage('portfolio');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (activePage !== 'home') {
        setActivePage('home');
        setTimeout(() => {
          const el = document.getElementById(link.id);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(link.id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: 'rgba(247, 248, 243, 0.94)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid var(--color-border)',
        transition: 'all 0.2s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4.75rem' }}>
        {/* Brand Logo */}
        <div
          onClick={() => {
            setActivePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', cursor: 'pointer', userSelect: 'none' }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              overflow: 'hidden',
              border: '1.5px solid var(--color-navy)',
              backgroundColor: 'var(--color-lime)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <img src="/dpsc-logo.png" alt="DPS'C" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem', fontWeight: 800, color: 'var(--color-navy)', letterSpacing: '-0.03em' }}>
                DPS'C
              </span>
              <span className="geo-dot" />
            </div>
            <span style={{ display: 'block', fontSize: '0.68rem', color: 'var(--color-text-secondary)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              DEVELOPMENT PER SECOND CREATOR
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.5rem' }} className="desktop-nav">
          {navLinks.map((link) => {
            const isPortfolioActive = link.page === 'portfolio' && activePage === 'portfolio';
            return (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                style={{
                  fontSize: '0.78rem',
                  fontWeight: isPortfolioActive ? 800 : 700,
                  letterSpacing: '0.04em',
                  color: isPortfolioActive ? 'var(--color-navy)' : 'var(--color-text-secondary)',
                  padding: '0.35rem 0.55rem',
                  borderRadius: 'var(--radius-xs)',
                  backgroundColor: isPortfolioActive ? 'var(--color-lime-light)' : 'transparent',
                  transition: 'all var(--transition-fast)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-navy)';
                }}
                onMouseLeave={(e) => {
                  if (!isPortfolioActive) {
                    e.currentTarget.style.color = 'var(--color-text-secondary)';
                  }
                }}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop Right CTA matching reference */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.75rem' }} className="desktop-cta">
          <button
            onClick={() => {
              if (activePage !== 'home') setActivePage('home');
              setTimeout(() => {
                const el = document.getElementById('kontak');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="btn btn-primary"
            style={{ padding: '0.65rem 1.25rem', fontSize: '0.78rem', letterSpacing: '0.04em' }}
          >
            KONSULTASI GRATIS
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Mobile Burger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Buka Menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '38px',
            height: '38px',
            borderRadius: 'var(--radius-xs)',
            border: '1px solid var(--color-border)',
            backgroundColor: 'var(--color-surface)',
            color: 'var(--color-navy)',
          }}
          className="mobile-burger"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            padding: '1.25rem 1.5rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                style={{
                  padding: '0.65rem 0.85rem',
                  textAlign: 'left',
                  borderRadius: 'var(--radius-xs)',
                  backgroundColor: link.page === 'portfolio' && activePage === 'portfolio' ? 'var(--color-lime-light)' : 'transparent',
                  fontWeight: 700,
                  color: 'var(--color-navy)',
                  fontSize: '0.85rem',
                  letterSpacing: '0.04em',
                }}
              >
                {link.label}
              </button>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (activePage !== 'home') setActivePage('home');
                setTimeout(() => {
                  const el = document.getElementById('kontak');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '0.75rem' }}
            >
              KONSULTASI GRATIS
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex !important; }
          .desktop-cta { display: flex !important; }
          .mobile-burger { display: none !important; }
        }
      `}</style>
    </header>
  );
}
