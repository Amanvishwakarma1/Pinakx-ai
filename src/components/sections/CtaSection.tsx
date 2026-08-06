import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Send } from 'lucide-react';
import { MagneticButton } from '../common/MagneticButton';

export const CtaSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleInitiate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff3b30', '#00f0ff', '#ffffff', '#e63946'],
    });

    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-32 md:py-48 bg-[#050505] bg-grid-pattern bg-noise overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#ff3b30]/20 to-[#00f0ff]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        <div className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full border border-white/10 glass-panel mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping" />
          <span className="font-mono text-xs font-semibold tracking-widest text-[#8e8e93] uppercase">
            INITIATE PARTNERSHIP
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold font-display tracking-tighter text-white uppercase leading-[0.95] mb-8">
          READY TO ENGINEER THE <span className="text-gradient-accent">FUTURE?</span>
        </h2>

        <p className="max-w-2xl mx-auto text-base sm:text-xl text-[#8e8e93] font-sans font-light leading-relaxed mb-12">
          Join leading biomedical labs, financial institutions, and autonomous robotics fleets deploying Pinakx AI cognitive swarms today.
        </p>

        {!submitted ? (
          <form onSubmit={handleInitiate} className="max-w-md mx-auto relative flex items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR ENTERPRISE EMAIL..."
              required
              className="w-full px-6 py-4 rounded-full bg-[#111115] border border-white/10 text-white placeholder-[#55555c] font-mono text-xs tracking-wider focus:outline-none focus:border-[#ff3b30] transition-colors pr-36"
            />
            <MagneticButton
              type="submit"
              size="sm"
              variant="primary"
              cursorText="JOIN"
              className="absolute right-1.5"
              icon={<Send className="w-3.5 h-3.5" />}
            >
              Initiate
            </MagneticButton>
          </form>
        ) : (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-6 rounded-2xl glass-panel border border-[#00f0ff]/40 max-w-md mx-auto"
          >
            <Sparkles className="w-8 h-8 text-[#00f0ff] mx-auto mb-2" />
            <h3 className="font-display font-bold text-xl text-white mb-1">INITIATION RECEIVED</h3>
            <p className="font-mono text-xs text-[#8e8e93]">
              A Senior AI Architect will connect with your team within 4 hours.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};
