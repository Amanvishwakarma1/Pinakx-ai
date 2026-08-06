import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../context/useAppStore';

const LOADING_STEPS = [
  'SYNTHESIZING NEURAL FABRIC...',
  'INITIALIZING 4D RADIANCE SPHERES...',
  'ORCHESTRATING AGENT SWARMS...',
  'CALIBRATING SUB-10MS LATENCY...',
  'WELCOME TO THE NEXT EPOCH',
];

export const CinematicLoader: React.FC = () => {
  const { isLoaded, setLoaded } = useAppStore();
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    // Realistic progress ticker
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoaded(true), 600);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 3;
        const next = Math.min(100, prev + increment);
        
        // Update subtext index based on progress
        const step = Math.min(
          LOADING_STEPS.length - 1,
          Math.floor((next / 100) * LOADING_STEPS.length)
        );
        setStepIndex(step);

        return next;
      });
    }, 65);

    return () => clearInterval(interval);
  }, [setLoaded]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] bg-[#050505] bg-grid-pattern bg-noise flex flex-col justify-between p-8 md:p-16 select-none"
        >
          {/* Top Header Row */}
          <div className="flex justify-between items-center text-xs font-mono tracking-widest text-[#8e8e93] uppercase">
            <div className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#ff3b30] animate-pulse" />
              <span>PINAKX AI INTELLIGENCE LAB</span>
            </div>
            <span>SYS_VER_4.02.2026</span>
          </div>

          {/* Center Brand & Progress Display */}
          <div className="my-auto max-w-4xl mx-auto w-full text-center">
            {/* Logo Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-flex justify-center mb-8"
            >
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#ff3b30] to-[#00f0ff] p-[1px] shadow-neon">
                <div className="w-full h-full bg-[#050505] rounded-2xl flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" viewBox="0 0 100 100" fill="none">
                    <path d="M50 15L85 85H65L50 52L35 85H15L50 15Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
            </motion.div>

            {/* Giant Title */}
            <h1 className="text-4xl md:text-7xl font-bold tracking-tighter mb-6 font-display text-white">
              PINAKX <span className="text-gradient-accent">AI</span>
            </h1>

            {/* Status Step Subtext */}
            <div className="h-8 mb-12">
              <motion.p
                key={stepIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="font-mono text-xs md:text-sm tracking-widest text-[#00f0ff] uppercase"
              >
                {LOADING_STEPS[stepIndex]}
              </motion.p>
            </div>

            {/* Progress Bar Container */}
            <div className="relative w-full max-w-md mx-auto h-1.5 bg-[#17171d] rounded-full overflow-hidden mb-6 border border-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#ff3b30] via-[#e63946] to-[#00f0ff]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.1 }}
              />
            </div>

            {/* Percentage Display */}
            <div className="font-mono text-5xl md:text-6xl font-bold text-white tracking-tighter">
              {progress.toString().padStart(3, '0')}
              <span className="text-2xl text-[#ff3b30] ml-1">%</span>
            </div>
          </div>

          {/* Bottom Footer Row */}
          <div className="flex justify-between items-center text-xs font-mono text-[#55555c]">
            <span>AUTONOMOUS SPATIAL ARCHITECTURE</span>
            <span>RIGHTS RESERVED © 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
