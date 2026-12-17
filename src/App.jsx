import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import UspSection from './components/UspSection';
import PricingSection from './components/PricingSection';
import PortfolioPreviewSection from './components/PortfolioPreviewSection';
import AboutTeamSection from './components/AboutTeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { applyPageSeo } from './lib/seo';

const PortfolioCatalogPage = lazy(() => import('./components/PortfolioCatalogPage'));
const ArticlesPage = lazy(() => import('./components/ArticlesPage'));
const ArticleDetailPage = lazy(() => import('./components/ArticleDetailPage'));
const AdminPage = lazy(() => import('./components/AdminPage'));

const DEFAULT_TITLE = "DPS'C | Development Per Second Creator | Mitra Pertumbuhan Digital & Jasa Website";

function getAdminPath() {
  const raw = String(import.meta.env.VITE_ADMIN_PATH || '/admin').trim();
  const normalized = (raw.startsWith('/') ? raw : `/${raw}`).replace(/\/+$/, '');
  return normalized || '/admin';
}

const ADMIN_PATH = getAdminPath();

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [prefilledPackage, setPrefilledPackage] = useState('');
  const [prefilledProject, setPrefilledProject] = useState('');

  const pathname = location.pathname;
  const activePage = pathname.startsWith('/portofolio')
    ? 'portfolio'
    : pathname.startsWith('/artikel')
    ? 'artikel'
    : pathname === ADMIN_PATH || pathname.startsWith(`${ADMIN_PATH}/`)
    ? 'admin'
    : 'home';

  useEffect(() => {
    if (activePage === 'home') {
      applyPageSeo({
        title: DEFAULT_TITLE,
        description:
          "DPS'C (Development Per Second Creator) adalah mitra pembuatan website profesional, transparan, dan fleksibel untuk organisasi kampus, UMKM, instansi, dan personal branding.",
        path: '/',
      });
    } else if (activePage === 'portfolio') {
      applyPageSeo({
        title: "Portofolio Proyek Digital | DPS'C",
        description:
          "Jelajahi berbagai solusi digital dan proyek website yang telah dirancang oleh tim DPS'C untuk organisasi kampus, UMKM, dan instansi.",
        path: '/portofolio',
      });
    } else if (activePage === 'admin') {
      applyPageSeo({
        title: "Admin Panel | DPS'C",
        description: "Panel administrasi internal DPS'C.",
        path: ADMIN_PATH,
        robots: 'noindex, nofollow',
      });
    }
  }, [activePage]);

  const setActivePage = (page) => {
    if (page === 'portfolio') navigate('/portofolio');
    else if (page === 'artikel') navigate('/artikel');
    else if (page === 'admin') navigate(ADMIN_PATH);
    else navigate('/');
  };

  const scrollToHomeSection = (sectionId) => {
    if (activePage !== 'home') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 140);
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleConsultClick = () => {
    scrollToHomeSection('kontak');
  };

  const handleSelectPackage = (packageName) => {
    setPrefilledPackage(packageName);
    scrollToHomeSection('kontak');
  };

  const handleOpenPortfolio = () => {
    navigate('/portofolio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticles = () => {
    navigate('/artikel');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConsultWithProject = (projectTitle) => {
    setPrefilledProject(projectTitle);
    scrollToHomeSection('kontak');
  };

  if (activePage === 'admin') {
    return (
      <Suspense fallback={<div style={{ padding: '4rem 1.5rem', textAlign: 'center', fontWeight: 700 }}>Memuat Admin Panel...</div>}>
        <AdminPage onBackToSite={handleBackToHome} />
      </Suspense>
    );
  }

  return (
    <div className="dpsc-app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Global Sticky Navigation */}
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      {/* Main Content Area */}
      <main style={{ flexGrow: 1 }}>
        <Suspense fallback={<div style={{ padding: '5rem 1.5rem', textAlign: 'center', fontWeight: 700 }}>Memuat halaman...</div>}>
          <Routes>
          <Route
            path="/"
            element={
              <>
                <HeroSection
                  onOpenPortfolio={handleOpenPortfolio}
                  onConsultClick={handleConsultClick}
                />
                <UspSection onConsultClick={handleConsultClick} />
                <PricingSection onSelectPackage={handleSelectPackage} />
                <PortfolioPreviewSection
                  onOpenAllPortfolio={handleOpenPortfolio}
                  onSelectProject={handleOpenPortfolio}
                />
                <AboutTeamSection onConsultClick={handleConsultClick} />
                <ContactSection
                  prefilledPackage={prefilledPackage}
                  prefilledProject={prefilledProject}
                />
              </>
            }
          />
          <Route
            path="/portofolio"
            element={
              <PortfolioCatalogPage
                onBackToHome={handleBackToHome}
                onConsultWithProject={handleConsultWithProject}
              />
            }
          />
          <Route
            path="/artikel"
            element={
              <ArticlesPage
                onBackToHome={handleBackToHome}
                onConsultClick={handleConsultClick}
              />
            }
          />
          <Route
            path="/artikel/:slug"
            element={<ArticleDetailPage onConsultClick={handleConsultClick} />}
          />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      {/* Global Footer */}
      <Footer
        onNavClick={scrollToHomeSection}
        onOpenPortfolio={handleOpenPortfolio}
        onOpenArticles={handleOpenArticles}
      />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}
