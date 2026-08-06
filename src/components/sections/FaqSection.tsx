import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../../constants';
import { SectionHeader } from '../common/SectionHeader';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="relative py-28 md:py-40 bg-[#050505] bg-grid-pattern bg-noise overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="KNOWLEDGE & ARCHITECTURE"
          title="FREQUENTLY ASKED INQUIRIES"
          subtitle="Clear answers on our synthetic intelligence frameworks, private cloud deployment models, and consensus latencies."
        />

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                data-cursor="magnetic"
                data-cursor-text={isOpen ? 'CLOSE' : 'OPEN'}
                className="glass-card rounded-2xl overflow-hidden border border-white/10 transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-6 md:p-8 flex items-center justify-between text-left focus:outline-none group"
                >
                  <div className="flex items-center space-x-4 pr-4">
                    <span className="font-mono text-xs text-[#00f0ff] font-bold">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white group-hover:text-[#ff3b30] transition-colors">
                      {item.question}
                    </h3>
                  </div>

                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white shrink-0 group-hover:border-[#ff3b30]/50 transition-colors">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#ff3b30]" />
                    ) : (
                      <Plus className="w-4 h-4 text-white" />
                    )}
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-sm sm:text-base text-[#8e8e93] leading-relaxed font-sans border-t border-white/5 pt-4">
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#ff3b30]/10 text-[#ff3b30] border border-[#ff3b30]/20 mb-3">
                          CATEGORY: {item.category}
                        </span>
                        <p>{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
