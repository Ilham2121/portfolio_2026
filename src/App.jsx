import { useState, useCallback, useEffect } from 'react';
import { useLenis } from './hooks/useLenis';

import PageLoader from './components/sections/PageLoader';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Stats from './components/sections/Stats';
import TechStack from './components/sections/TechStack';
import Experience from './components/sections/Experience';
import Portfolio from './components/sections/Portfolio';
import Certifications from './components/sections/Certifications';
import Activities from './components/sections/Activities';
import Writing from './components/sections/Writing';
import Footer from './components/layout/Footer';
import NavMenu from './components/overlays/NavMenu';
import RequestModal from './components/overlays/RequestModal';
import DocumentPreviewModal from './components/overlays/DocumentPreviewModal';

import './styles/components.css';
import './styles/carousel.css';
import './styles/loader.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/overlays.css';

function shouldSkipLoader() {
  if (typeof window === 'undefined') return true;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return sessionStorage.getItem('portfolio_loader_seen') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [loading, setLoading] = useState(() => !shouldSkipLoader());
  const [ready, setReady] = useState(() => shouldSkipLoader());
  const [navOpen, setNavOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);
  const { stopScroll, startScroll } = useLenis();

  const isScrollLocked = loading || navOpen || modalOpen || Boolean(previewDoc);

  useEffect(() => {
    if (isScrollLocked) stopScroll();
    else startScroll();
  }, [isScrollLocked, stopScroll, startScroll]);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
    setReady(true);
  }, []);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const openNav = useCallback(() => setNavOpen(true), []);
  const closeNav = useCallback(() => setNavOpen(false), []);
  const openPreviewDoc = useCallback((doc) => setPreviewDoc(doc), []);
  const closePreviewDoc = useCallback(() => setPreviewDoc(null), []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      {loading && <PageLoader onComplete={handleLoaderComplete} />}

      <Header ready={ready} onOpenNav={openNav} onOpenModal={openModal} />

      <main id="main">
        <Hero ready={ready} onOpenModal={openModal} />
        <About />
        <Stats />
        <TechStack />
        <Experience />
        <Portfolio />
        <Certifications onPreviewDoc={openPreviewDoc} />
        <Activities onPreviewDoc={openPreviewDoc} />
        <Writing />
      </main>

      <Footer onOpenModal={openModal} />

      <NavMenu isOpen={navOpen} onClose={closeNav} onOpenModal={openModal} />
      <RequestModal isOpen={modalOpen} onClose={closeModal} />
      <DocumentPreviewModal doc={previewDoc} onClose={closePreviewDoc} />
    </>
  );
}
