import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Play, Activity } from 'lucide-react';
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

  const scrollToModels = () => {
    const el = document.querySelector('#models');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-28 pb-20 overflow-hidden bg-noise"
    >
      <ParticleCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center space-x-3 px-4 py-2 rounded-full glass-panel border border-white/10 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff3b30] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff3b30]"></span>
          </span>
          <span className="font-mono text-xs tracking-widest text-[#8e8e93] uppercase">
            PINAKX v4.02 — NEURAL SWARM ONLINE
          </span>
          <Activity className="w-3.5 h-3.5 text-[#00f0ff]" />
        </motion.div>

        <h1
          ref={headingRef}
          className="text-5xl sm:text-7xl md:text-9xl lg:text-[130px] font-bold font-display tracking-tighter text-white leading-[0.9] mb-8 uppercase"
        >
          PINAKX <span className="text-gradient-accent">AI</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-2xl text-base sm:text-xl md:text-2xl text-[#8e8e93] font-light leading-relaxed mb-12 font-sans"
        >
          Engineering synthetic cognitive architectures, 4D spatial radiance fields, and sub-10ms autonomous agent swarms for enterprise frontiers.
        </motion.p>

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
            onClick={scrollToModels}
            icon={<ArrowDownRight className="w-5 h-5" />}
          >
            Explore Models
          </MagneticButton>

          <MagneticButton
            size="lg"
            variant="glass"
            cursorText="SHOWCASE"
            onClick={scrollToAbout}
            icon={<Play className="w-4 h-4 fill-white" />}
          >
            Watch Reel
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl pt-8 border-t border-white/10"
        >
          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              &lt; 4.2<span className="text-[#ff3b30]">ms</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#8e8e93] tracking-widest uppercase">
              Inference Latency
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              1.2<span className="text-[#00f0ff]">T</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#8e8e93] tracking-widest uppercase">
              Parameters
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              10,000<span className="text-[#ff3b30]">+</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#8e8e93] tracking-widest uppercase">
              Agent Swarms
            </div>
          </div>

          <div className="glass-panel p-4 sm:p-6 rounded-2xl text-center">
            <div className="font-mono text-2xl sm:text-3xl font-bold text-white mb-1">
              99.999<span className="text-[#00f0ff]">%</span>
            </div>
            <div className="font-mono text-[10px] sm:text-xs text-[#8e8e93] tracking-widest uppercase">
              Consensus Accuracy
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none"
      >
        <span className="font-mono text-[10px] tracking-widest text-[#55555c] uppercase">
          SCROLL TO EXPLORE
        </span>
        <div className="w-5 h-9 rounded-full border border-white/20 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="w-1.5 h-2.5 rounded-full bg-[#ff3b30]"
          />
        </div>
      </motion.div>
    </section>
  );
};
