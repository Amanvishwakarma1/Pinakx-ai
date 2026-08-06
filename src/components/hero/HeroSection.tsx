import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Zap, Target } from 'lucide-react';
import { ParticleCanvas } from '../three/ParticleCanvas';
import { MagneticButton } from '../common/MagneticButton';
import { initTextSplitAnimation } from '../../animations/gsapHelper';

export const HeroSection: React.FC = () => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headingRef.current) {
      initTextSplitAnimation(headingRef.current, containerRef.current || undefined);
    }
  }, []);

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-32 pb-24 overflow-hidden bg-noise"
    >
      {/* WebGL 3D Particle & Neural Constellation Canvas */}
      <ParticleCanvas />

      {/* Pinaka Geometric Energy Arcs & Laser Trajectories */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Curved Arc 1 */}
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full border border-white/5 opacity-40 animate-spin-slow" />
        {/* Curved Arc 2 */}
        <div className="absolute -bottom-60 -right-60 w-[800px] h-[800px] rounded-full border border-[#5B5FFF]/10 opacity-30" />
        {/* Precision Laser Line */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center flex flex-col items-center">
        
        {/* Precision Live Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-3 px-4 py-2 rounded-full glass-panel border border-white/10 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00E5FF]"></span>
          </span>
          <span className="font-mono text-xs tracking-widest text-[#BBBBBB] uppercase">
            PINAKXAI ARCHITECTURE ENGINE // v4.02
          </span>
          <Target className="w-3.5 h-3.5 text-[#5B5FFF]" />
        </motion.div>

        {/* Master Precision Headline */}
        <h1
          ref={headingRef}
          className="text-4xl sm:text-6xl md:text-8xl lg:text-[110px] font-bold font-display tracking-tighter text-white leading-[0.95] mb-8 uppercase"
        >
          BUILDING THE FUTURE <br />
          WITH <span className="text-gradient-indigo">PRECISION.</span>
        </h1>

        {/* Subtitle Statement */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-3xl text-base sm:text-xl md:text-2xl text-[#BBBBBB] font-light leading-relaxed mb-12 font-sans"
        >
          We engineer enterprise AI platforms, cloud infrastructure, SaaS solutions, and spatial software architectures with uncompromising craftsmanship.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-5 mb-16"
        >
          <MagneticButton
            size="lg"
            variant="primary"
            cursorText="EXPLORE"
            onClick={scrollToServices}
            icon={<ArrowDownRight className="w-5 h-5" />}
          >
            Explore Solutions
          </MagneticButton>

          <MagneticButton
            size="lg"
            variant="glass"
            cursorText="INITIATE"
            onClick={scrollToContact}
            icon={<Zap className="w-4 h-4 text-[#00E5FF]" />}
          >
            Initiate Project
          </MagneticButton>
        </motion.div>

        {/* Brand Key Pillar Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl pt-8 border-t border-white/10"
        >
          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              &lt; 4.2<span className="text-[#5B5FFF]">ms</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#777777] tracking-widest uppercase">
              Inference Speed
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              99.999<span className="text-[#00E5FF]">%</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#777777] tracking-widest uppercase">
              Infrastructure SLA
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              100<span className="text-[#7B3CFF]">/100</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#777777] tracking-widest uppercase">
              Precision Rating
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              Zero<span className="text-[#D4AF37]">-Drift</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#777777] tracking-widest uppercase">
              Security Enclave
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
      >
        <span className="font-mono text-[10px] tracking-widest text-[#777777] uppercase">
          DISCOVER PRECISION
        </span>
        <div className="w-5 h-9 rounded-full border border-white/20 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1.5 h-2.5 rounded-full bg-[#5B5FFF]"
          />
        </div>
      </motion.div>
    </section>
  );
};
