import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UspSection from './components/UspSection';
import PricingSection from './components/PricingSection';
import PortfolioPreviewSection from './components/PortfolioPreviewSection';
import PortfolioCatalogPage from './components/PortfolioCatalogPage';
import AboutTeamSection from './components/AboutTeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'portfolio'
  const [prefilledPackage, setPrefilledPackage] = useState('');
  const [prefilledProject, setPrefilledProject] = useState('');

  // Handle CTA interactions from home
  const handleConsultClick = () => {
    setActivePage('home');
    setTimeout(() => {
      const el = document.getElementById('kontak');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleSelectPackage = (packageName) => {
    setPrefilledPackage(packageName);
    setActivePage('home');
    setTimeout(() => {
      const el = document.getElementById('kontak');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleOpenPortfolio = () => {
    setActivePage('portfolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConsultWithProject = (projectTitle) => {
    setPrefilledProject(projectTitle);
    setActivePage('home');
    setTimeout(() => {
      const el = document.getElementById('kontak');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="dpsc-app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Global Sticky Navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        {activePage === 'home' ? (
          <>
            {/* 1. Hero Section */}
            <HeroSection
              onOpenPortfolio={handleOpenPortfolio}
              onConsultClick={handleConsultClick}
            />

            {/* 2. Nilai, Keunggulan & Alur Kerja Transparan */}
            <UspSection onConsultClick={handleConsultClick} />

            {/* 3. Paket Harga Terstruktur */}
            <PricingSection onSelectPackage={handleSelectPackage} />

            {/* 4. Cuplikan Portofolio Unggulan */}
            <PortfolioPreviewSection
              onOpenAllPortfolio={handleOpenPortfolio}
              onSelectProject={() => {
                setActivePage('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 5. Tentang Kami (Founding Team) */}
            <AboutTeamSection onConsultClick={handleConsultClick} />

            {/* 6. Kontak & Konsultasi Langsung */}
            <ContactSection
              prefilledPackage={prefilledPackage}
              prefilledProject={prefilledProject}
            />
          </>
        ) : (
          /* Halaman Katalog Portofolio Terpisah */
          <PortfolioCatalogPage
            onBackToHome={handleBackToHome}
            onConsultWithProject={handleConsultWithProject}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavClick={(id) => {
          if (activePage !== 'home') setActivePage('home');
          setTimeout(() => {
            const el = document.getElementById(id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        onOpenPortfolio={handleOpenPortfolio}
      />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}
