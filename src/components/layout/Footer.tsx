import React, { useState, useEffect } from 'react';
import { ArrowUp, Award, MessageSquare } from 'lucide-react';
import { SITE_CONFIG, NAV_LINKS } from '../../constants';

export const Footer: React.FC = () => {
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#050505] text-white border-t border-white/10 pt-20 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#5B5FFF] to-[#00E5FF] p-[1px] shadow-indigo">
                  <div className="w-full h-full bg-[#050505] rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 100 100" fill="none">
                      <path d="M50 15L85 85H65L50 52L35 85H15L50 15Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <span className="font-display font-bold text-2xl tracking-tighter">
                  PINAK<span className="text-[#5B5FFF]">XAI</span>
                </span>
              </div>

              <p className="text-sm text-[#BBBBBB] leading-relaxed max-w-sm font-sans mb-8">
                Engineering enterprise AI products, cloud platforms, business software suites, and spatial intelligence with precision.
              </p>
            </div>

            {/* Live Clock */}
            <div className="p-4 rounded-2xl glass-panel border border-white/5 inline-flex items-center space-x-4 max-w-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-pulse" />
              <div>
                <div className="font-mono text-[10px] text-[#777777] uppercase">TELEMETRY TIME (UTC)</div>
                <div className="font-mono text-sm font-bold text-white">{timeStr || '11:22:45'}</div>
              </div>
            </div>
          </div>

          {/* Navigation Map */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs text-[#777777] tracking-widest uppercase mb-6 font-bold">
              MAP // NAVIGATION
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    data-cursor="magnetic"
                    className="font-mono text-xs text-[#BBBBBB] hover:text-[#5B5FFF] transition-colors uppercase tracking-wider"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Recognition & Social */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <h4 className="font-mono text-xs text-[#777777] tracking-widest uppercase mb-6 font-bold">
                GLOBAL RECOGNITION
              </h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {SITE_CONFIG.awards.map((award, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-full text-[10px] font-mono glass-panel text-white/90 border border-white/10 flex items-center space-x-1.5"
                  >
                    <Award className="w-3 h-3 text-[#5B5FFF]" />
                    <span>{award}</span>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs text-[#777777] tracking-widest uppercase mb-4 font-bold">
                CONNECT WITH LABS
              </h4>
              <div className="flex space-x-3">
                <a
                  href="#"
                  data-cursor="magnetic"
                  data-cursor-text="TWITTER"
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#BBBBBB] hover:text-white hover:border-[#5B5FFF]/50 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  data-cursor="magnetic"
                  data-cursor-text="GITHUB"
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#BBBBBB] hover:text-white hover:border-[#00E5FF]/50 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                </a>
                <a
                  href="#"
                  data-cursor="magnetic"
                  data-cursor-text="DISCORD"
                  className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-[#BBBBBB] hover:text-white hover:border-[#5B5FFF]/50 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-mono text-xs text-[#777777]">
            © {SITE_CONFIG.year} PINAKXAI TECHNOLOGY INC. ALL RIGHTS RESERVED. PRECISION ENGINEERING.
          </div>

          <button
            onClick={scrollToTop}
            data-cursor="magnetic"
            data-cursor-text="TOP"
            className="flex items-center space-x-2 font-mono text-xs text-[#BBBBBB] hover:text-white transition-colors"
          >
            <span>BACK TO TOP</span>
            <div className="w-8 h-8 rounded-full glass-panel flex items-center justify-center">
              <ArrowUp className="w-4 h-4 text-[#5B5FFF]" />
            </div>
          </button>
        </div>

        {/* Backdrop Watermark */}
        <div className="mt-16 text-center select-none opacity-5 pointer-events-none">
          <h1 className="text-[12vw] font-bold font-display tracking-tighter text-white uppercase leading-none">
            PINAKXAI
          </h1>
        </div>
      </div>
    </footer>
  );
};
