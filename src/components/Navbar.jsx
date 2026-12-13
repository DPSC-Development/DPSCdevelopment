import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ activePage, setActivePage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const scrollLockTimeoutRef = useRef(null);

  const navLinks = [
    { label: 'KEUNGGULAN', id: 'keunggulan', page: 'home' },
    { label: 'PAKET HARGA', id: 'harga', page: 'home' },
    { label: 'PORTOFOLIO', id: 'portofolio-preview', page: 'home' },
    { label: 'ARTIKEL', id: 'artikel', page: 'artikel' },
    { label: 'TENTANG KAMI', id: 'tim', page: 'home' },
    { label: 'KONTAK', id: 'kontak', page: 'home' },
  ];

  // Scroll spy to detect active section in view
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (activePage === 'portfolio') {
        setActiveSection('portofolio-preview');
        return;
      }

      if (activePage === 'artikel') {
        setActiveSection('artikel');
        return;
      }

      if (activePage !== 'home') {
        setActiveSection('');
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

      // Check sections in actual landing page DOM order
      const sections = ['keunggulan', 'harga', 'portofolio-preview', 'tim', 'kontak'];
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

    if (link.page === 'artikel') {
      setActivePage('artikel');
      setActiveSection('artikel');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (link.page === 'portfolio') {
      setActivePage('portfolio');
      setActiveSection('portofolio-preview');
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
        backgroundColor: 'var(--color-lime)',
        borderBottom: '2px solid var(--color-navy)',
        boxShadow: isScrolled ? '0 6px 24px rgba(12, 20, 26, 0.14)' : '0 4px 20px rgba(12, 20, 26, 0.08)',
        transition: 'all 0.2s ease',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '3.6rem' }}>
        {/* Brand Logo with New Uploaded Horizontal Logo */}
        <div
          onClick={() => {
            setActivePage('home');
            setActiveSection('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', userSelect: 'none' }}
        >
          <img
            src="/dpsc-logo.png"
            alt="DPS Creators"
            style={{
              height: '33px',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>

        {/* Desktop Nav Links (Compact) */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '1.45rem' }} className="desktop-nav">
          {navLinks.map((link) => {
            const isActive =
              (link.id === 'portofolio-preview' && activePage === 'portfolio') ||
              (link.id === 'artikel' && activePage === 'artikel') ||
              (activePage === 'home' && activeSection === link.id);

            return (
              <button
                key={link.label}
                onClick={() => handleNavClick(link)}
                style={{
                  position: 'relative',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  color: 'var(--color-navy)',
                  padding: '0.25rem 0.1rem',
                  transition: 'opacity 0.15s ease',
                  display: 'inline-flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  opacity: isActive ? 1 : 0.75,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.opacity = '0.75';
                }}
              >
                <span>{link.label}</span>

                {/* Flat, Solid, Clean Navy Underline Bar */}
                <span
                  style={{
                    position: 'absolute',
                    bottom: '-3px',
                    left: 0,
                    right: 0,
                    height: '2.5px',
                    backgroundColor: 'var(--color-navy)',
                    borderRadius: '2px',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    transformOrigin: 'center',
                    transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.15s ease',
                    opacity: isActive ? 1 : 0,
                    boxShadow: 'none',
                  }}
                />
              </button>
            );
          })}
        </nav>

        {/* Desktop Right CTA: High Contrast Obsidian Navy (Compact) */}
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
            style={{
              padding: '0.45rem 1.05rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.04em',
              backgroundColor: 'var(--color-navy)',
              color: 'var(--color-lime)',
              border: '1.5px solid var(--color-navy)',
              borderRadius: 'var(--radius-xs)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              boxShadow: '0 2px 6px rgba(12, 20, 26, 0.18)',
              transition: 'all 0.15s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#141E26';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-navy)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span>KONSULTASI GRATIS</span>
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Mobile Burger Button (Compact) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Buka Menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '34px',
            height: '34px',
            borderRadius: 'var(--radius-xs)',
            border: '1.5px solid var(--color-navy)',
            backgroundColor: 'transparent',
            color: 'var(--color-navy)',
          }}
          className="mobile-burger"
        >
          {mobileMenuOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            backgroundColor: 'var(--color-lime)',
            borderBottom: '2px solid var(--color-navy)',
            padding: '1.25rem 1.5rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navLinks.map((link) => {
              const isActive =
                (link.id === 'portofolio-preview' && activePage === 'portfolio') ||
                (link.id === 'artikel' && activePage === 'artikel') ||
                (activePage === 'home' && activeSection === link.id);

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  style={{
                    padding: '0.75rem 1rem',
                    textAlign: 'left',
                    borderRadius: 'var(--radius-xs)',
                    backgroundColor: isActive ? 'rgba(12, 20, 26, 0.12)' : 'transparent',
                    borderLeft: isActive ? '3.5px solid var(--color-navy)' : '3.5px solid transparent',
                    fontWeight: 800,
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
              style={{
                width: '100%',
                marginTop: '0.75rem',
                padding: '0.8rem 1rem',
                backgroundColor: 'var(--color-navy)',
                color: 'var(--color-lime)',
                borderRadius: 'var(--radius-xs)',
                fontWeight: 800,
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
              }}
            >
              <span>KONSULTASI GRATIS</span>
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
