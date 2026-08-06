import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../context/useAppStore';

const LOADING_STEPS = [
  'INITIALIZING ENERGY POINT...',
  'EXPANDING TENSION LINE...',
  'SYNTHESIZING NEURAL GEOMETRY...',
  'CALIBRATING PRECISION MATRIX...',
  'WELCOME TO PINAKXAI',
];

export const CinematicLoader: React.FC = () => {
  const { isLoaded, setLoaded } = useAppStore();
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoaded(true), 600);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(100, prev + increment);
        
        const step = Math.min(
          LOADING_STEPS.length - 1,
          Math.floor((next / 100) * LOADING_STEPS.length)
        );
        setStepIndex(step);

        return next;
      });
    }, 60);

    return () => clearInterval(interval);
  }, [setLoaded]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[99999] bg-[#050505] bg-noise flex flex-col justify-between p-8 md:p-16 select-none overflow-hidden"
        >
          {/* Header Row */}
          <div className="flex justify-between items-center text-xs font-mono tracking-widest text-[#777777] uppercase">
            <div className="flex items-center space-x-3">
              <span className="w-2 h-2 rounded-full bg-[#5B5FFF] animate-pulse" />
              <span>PINAKXAI ARCHITECTURE LABS</span>
            </div>
            <span>EST. 2026 // PRECISION CORE</span>
          </div>

          {/* Center Brand Sequence */}
          <div className="my-auto max-w-4xl mx-auto w-full text-center relative flex flex-col items-center">
            
            {/* 1. Tiny Energy Point */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0.8] }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="w-3 h-3 rounded-full bg-[#00E5FF] shadow-cyan mb-8"
            />

            {/* 2. Expanding Glowing Line */}
            <div className="relative w-full max-w-xs sm:max-w-md h-[2px] bg-white/10 overflow-hidden mb-12">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1, ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-[#5B5FFF] via-[#00E5FF] to-[#D4AF37]"
              />
            </div>

            {/* 3. PinakXAI Geometric Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6 flex items-center justify-center space-x-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#5B5FFF] to-[#00E5FF] p-[1px] shadow-indigo">
                <div className="w-full h-full bg-[#050505] rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" viewBox="0 0 100 100" fill="none">
                    <path d="M50 15L85 85H65L50 52L35 85H15L50 15Z" fill="currentColor" />
                  </svg>
                </div>
              </div>
              <h1 className="text-4xl sm:text-6xl font-bold font-display tracking-tighter text-white uppercase">
                PINAK<span className="text-gradient-indigo">XAI</span>
              </h1>
            </motion.div>

            {/* Subtext Step */}
            <div className="h-6 mb-8">
              <motion.p
                key={stepIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="font-mono text-xs tracking-widest text-[#00E5FF] uppercase font-semibold"
              >
                {LOADING_STEPS[stepIndex]}
              </motion.p>
            </div>

            {/* Percentage Display */}
            <div className="font-mono text-5xl sm:text-6xl font-bold text-white tracking-tighter">
              {progress.toString().padStart(3, '0')}
              <span className="text-2xl text-[#5B5FFF] ml-1">%</span>
            </div>
          </div>

          {/* Footer Row */}
          <div className="flex justify-between items-center text-xs font-mono text-[#777777]">
            <span>PRECISION · STRENGTH · CONTROL</span>
            <span>ALL RIGHTS RESERVED © 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
