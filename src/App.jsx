import { useState, useCallback, useEffect } from 'react';
import { useLenis } from './hooks/useLenis';

import PageLoader from './components/sections/PageLoader';
import Header from './components/layout/Header';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import TechStack from './components/sections/TechStack';
import Experience from './components/sections/Experience';
import Portfolio from './components/sections/Portfolio';
import Certifications from './components/sections/Certifications';
import Activities from './components/sections/Activities';
import Writing from './components/sections/Writing';
import Footer from './components/layout/Footer';
import NavMenu from './components/overlays/NavMenu';
import RequestModal from './components/overlays/RequestModal';

import './styles/components.css';
import './styles/loader.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/overlays.css';

function applyAdaptiveGrid() {
  const FONT_BASE = 16, baseWidth = 1920, coef = 0.6666;
  const w = window.innerWidth;
  const widthReduction = ((baseWidth - w) / baseWidth) * 100;
  const size = FONT_BASE - (FONT_BASE * (widthReduction * coef)) / 100;
  if (size > FONT_BASE) document.documentElement.style.fontSize = size + 'px';
  else document.documentElement.style.removeProperty('font-size');
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const { stopScroll, startScroll } = useLenis();

  useEffect(() => {
    applyAdaptiveGrid();
    window.addEventListener('resize', applyAdaptiveGrid);
    stopScroll();
    return () => window.removeEventListener('resize', applyAdaptiveGrid);
  }, [stopScroll]);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
    setReady(true);
    startScroll();
  }, [startScroll]);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const openNav = useCallback(() => setNavOpen(true), []);
  const closeNav = useCallback(() => setNavOpen(false), []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      {loading && <PageLoader onComplete={handleLoaderComplete} />}

      <Header ready={ready} onOpenNav={openNav} onOpenModal={openModal} />

      <main id="main">
        <Hero ready={ready} onOpenModal={openModal} />
        <About />
        <TechStack />
        <Experience />
        <Portfolio />
        <Certifications />
        <Activities />
        <Writing />
      </main>

      <Footer onOpenModal={openModal} />

      <NavMenu isOpen={navOpen} onClose={closeNav} onOpenModal={openModal} />
      <RequestModal isOpen={modalOpen} onClose={closeModal} />
    </>
  );
}
