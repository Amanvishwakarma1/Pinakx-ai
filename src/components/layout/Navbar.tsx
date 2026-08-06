import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../../constants';
import { useAppStore } from '../../context/useAppStore';
import { MagneticButton } from '../common/MagneticButton';

export const Navbar: React.FC = () => {
  const { soundEnabled, toggleSound, activeSection, setActiveSection } = useAppStore();
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (href: string, id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 transform ${
          visible ? 'translate-y-0' : '-translate-y-full'
        }`}
      >
        <div
          className={`w-full px-6 md:px-12 py-5 transition-all duration-300 ${
            scrolled ? 'glass-nav py-4 shadow-glass' : 'bg-transparent'
          }`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero', 'hero');
              }}
              data-cursor="magnetic"
              data-cursor-text="PINAKXAI"
              className="flex items-center space-x-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#5B5FFF] to-[#00E5FF] p-[1px] shadow-indigo transform group-hover:rotate-12 transition-transform duration-300">
                <div className="w-full h-full bg-[#050505] rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 100 100" fill="none">
                    <path d="M50 15L85 85H65L50 52L35 85H15L50 15Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
              <span className="font-display font-bold text-xl tracking-tighter text-white group-hover:text-[#5B5FFF] transition-colors">
                PINAK<span className="text-[#5B5FFF]">XAI</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 px-4 py-2 rounded-full glass-panel border border-white/10">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href, link.id);
                    }}
                    data-cursor="magnetic"
                    className={`relative px-4 py-1.5 text-xs font-mono tracking-wider font-medium uppercase transition-colors duration-300 ${
                      isActive ? 'text-white font-bold' : 'text-[#BBBBBB] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeTab"
                        className="absolute inset-0 bg-[#5B5FFF]/20 rounded-full border border-[#5B5FFF]/40 -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Right Tools */}
            <div className="hidden lg:flex items-center space-x-4">
              <button
                onClick={toggleSound}
                data-cursor="magnetic"
                data-cursor-text={soundEnabled ? 'MUTE' : 'UNMUTE'}
                className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#BBBBBB] hover:text-white hover:border-[#5B5FFF]/50 transition-all duration-300"
                aria-label="Toggle Audio"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-[#5B5FFF]" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <MagneticButton
                size="sm"
                variant="primary"
                cursorText="CONTACT"
                onClick={() => scrollToSection('#contact', 'contact')}
                icon={<ArrowUpRight className="w-4 h-4" />}
              >
                Initiate
              </MagneticButton>
            </div>

            {/* Mobile Drawer Toggle */}
            <div className="flex lg:hidden items-center space-x-3">
              <button
                onClick={toggleSound}
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#BBBBBB]"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-[#5B5FFF]" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[998] bg-[#050505] bg-grid-pattern bg-noise flex flex-col justify-between p-8 pt-28 lg:hidden"
          >
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + idx * 0.04 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href, link.id);
                  }}
                  className="font-display font-bold text-2xl text-white hover:text-[#5B5FFF] transition-colors flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-[#777777]">0{idx + 1}</span>
                </motion.a>
              ))}
            </div>

            <div className="pt-6">
              <MagneticButton
                size="lg"
                variant="primary"
                className="w-full"
                onClick={() => scrollToSection('#contact', 'contact')}
              >
                Initiate Project
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
