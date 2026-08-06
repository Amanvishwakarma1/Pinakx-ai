import React from 'react';
import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/cursor/CustomCursor';
import { CinematicLoader } from './components/loader/CinematicLoader';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { AiNetworkSection } from './components/sections/AiNetworkSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { HorizontalGallerySection } from './components/sections/HorizontalGallerySection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FaqSection } from './components/sections/FaqSection';
import { CtaSection } from './components/sections/CtaSection';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  // Initialize physical smooth scrolling momentum synced with GSAP
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#FFFFFF] selection:bg-[#5B5FFF] selection:text-white">
      {/* Custom Cursor System */}
      <CustomCursor />

      {/* Cinematic Energy Preloader Sequence */}
      <CinematicLoader />

      {/* Glassmorphic Navbar */}
      <Navbar />

      {/* Page Content Sections */}
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <AiNetworkSection />
        <ProcessSection />
        <HorizontalGallerySection />
        <PortfolioSection />
        <TestimonialsSection />
        <FaqSection />
        <CtaSection />
      </main>

      {/* Master Footer */}
      <Footer />
    </div>
  );
};

export default App;
