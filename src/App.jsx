import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UspSection from './components/UspSection';
import ServicesSection from './components/ServicesSection';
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

  const handleSelectService = (serviceTitle) => {
    setPrefilledPackage(serviceTitle);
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
            {/* 1. Hero Section with Interactive 3D Canvas */}
            <HeroSection
              onOpenPortfolio={handleOpenPortfolio}
              onConsultClick={handleConsultClick}
            />

            {/* 2. Yang Membedakan Kami (USP) */}
            <UspSection />

            {/* 3. Layanan, Workflow 7 Langkah, & Tech Stack */}
            <ServicesSection onSelectService={handleSelectService} />

            {/* 4. Paket Harga Terstruktur (Sesuai Permintaan User) */}
            <PricingSection onSelectPackage={handleSelectPackage} />

            {/* 5. Cuplikan Portofolio Unggulan & Banner Halaman Khusus */}
            <PortfolioPreviewSection
              onOpenAllPortfolio={handleOpenPortfolio}
              onSelectProject={(proj) => {
                setActivePage('portfolio');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* 6. Tentang Kami, Visi, Misi, & Profil Tim (Zahwan, Hafiz, Fatur) */}
            <AboutTeamSection />

            {/* 7. Formulir Permintaan Konsultasi & FAQ */}
            <ContactSection
              prefilledPackage={prefilledPackage}
              prefilledProject={prefilledProject}
            />
          </>
        ) : (
          /* Halaman Katalog Portofolio Terpisah (Sesuai Permintaan User) */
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
