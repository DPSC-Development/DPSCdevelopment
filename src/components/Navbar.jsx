import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { BRAND_INFO } from '../data/contentData';

export default function Navbar({ activePage, setActivePage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const scrollLockTimeoutRef = useRef(null);

  const navLinks = [
    { label: 'LAYANAN', id: 'layanan', page: 'home' },
    { label: 'PAKET HARGA', id: 'harga', page: 'home' },
    { label: 'KEUNGGULAN', id: 'usp', page: 'home' },
    { label: 'TENTANG KAMI', id: 'tim', page: 'home' },
    { label: 'PORTOFOLIO', id: 'portfolio-dedicated', page: 'portfolio' },
    { label: 'KONTAK', id: 'kontak', page: 'home' },
  ];

  // Scroll spy to detect active section in view
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (activePage === 'portfolio') {
        setActiveSection('portfolio-dedicated');
        return;
      }

      // If user just clicked a nav link, keep it locked during smooth scrolling
      if (scrollLockTimeoutRef.current) return;

      // When at the very top (Hero section), no section should be underlined
      if (window.scrollY < 260) {
        setActiveSection('');
        return;
      }

      // When near bottom of page -> strictly activate 'kontak'
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollPosition + windowHeight >= documentHeight - 120) {
        setActiveSection('kontak');
        return;
      }

      // Check sections in actual DOM order
      const sections = ['usp', 'layanan', 'harga', 'tim', 'kontak'];
      const viewportTrigger = 180;
      let current = '';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportTrigger && rect.bottom > viewportTrigger) {
            current = id;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollLockTimeoutRef.current) clearTimeout(scrollLockTimeoutRef.current);
    };
  }, [activePage]);

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);

    if (link.page === 'portfolio') {
      setActivePage('portfolio');
      setActiveSection('portfolio-dedicated');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Lock active section strictly to the clicked link so no other link flashes
    setActiveSection(link.id);
    if (scrollLockTimeoutRef.current) clearTimeout(scrollLockTimeoutRef.current);
    scrollLockTimeoutRef.current = setTimeout(() => {
      scrollLockTimeoutRef.current = null;
    }, 900);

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
            setActiveSection('');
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

        {/* Desktop Nav Links: Only ONE active line, 100% solid flat, NO glow/neon */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.75rem' }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive =
              (link.page === 'portfolio' && activePage === 'portfolio') ||
              (activePage === 'home' && activeSection === link.id);

            return (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                style={{
                  position: 'relative',
                  fontSize: '0.8rem',
                  fontWeight: isActive ? 800 : 700,
                  letterSpacing: '0.04em',
                  color: isActive ? 'var(--color-navy)' : 'var(--color-text-secondary)',
                  padding: '0.45rem 0.15rem',
                  transition: 'color 0.15s ease',
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--color-navy)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--color-text-secondary)';
                }}
              >
                <span>{link.label}</span>

                {/* Flat, Solid, Clean Underline Bar (No Glow / No Neon) */}
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-2px',
                    left: 0,
                    right: 0,
                    height: '2.5px',
                    backgroundColor: 'var(--color-lime)',
                    borderRadius: '2px',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'center',
                    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.15s ease',
                    opacity: isActive ? 1 : 0,
                    boxShadow: 'none', // Flat, no neon, no blur
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop Right CTA */}
        <div style={{ display: 'none', alignItems: 'center', gap: '0.75rem' }} className="desktop-cta">
          <button
            onClick={() => {
              if (activePage !== 'home') setActivePage('home');
              setActiveSection('kontak');
              if (scrollLockTimeoutRef.current) clearTimeout(scrollLockTimeoutRef.current);
              scrollLockTimeoutRef.current = setTimeout(() => {
                scrollLockTimeoutRef.current = null;
              }, 900);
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

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            padding: '1.25rem 1.5rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navLinks.map((link) => {
              const isActive =
                (link.page === 'portfolio' && activePage === 'portfolio') ||
                (activePage === 'home' && activeSection === link.id);

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  style={{
                    padding: '0.75rem 1rem',
                    textAlign: 'left',
                    borderRadius: 'var(--radius-xs)',
                    backgroundColor: isActive ? 'var(--color-lime-light)' : 'transparent',
                    borderLeft: isActive ? '3.5px solid var(--color-lime)' : '3.5px solid transparent',
                    fontWeight: isActive ? 800 : 700,
                    color: 'var(--color-navy)',
                    fontSize: '0.85rem',
                    letterSpacing: '0.04em',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--color-navy)' }} />
                  )}
                </button>
              );
            })}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (activePage !== 'home') setActivePage('home');
                setActiveSection('kontak');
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
