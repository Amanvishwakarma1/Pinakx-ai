import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FLAGSHIP_MODELS } from '../../constants';
import { SectionHeader } from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export const HorizontalGallerySection: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = gsap.fromTo(
      targetRef.current,
      { translateX: 0 },
      {
        translateX: '-75%',
        ease: 'none',
        duration: 1,
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '+=2000',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      }
    );

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <section id="models" ref={triggerRef} className="relative overflow-hidden bg-[#050505] text-white">
      <div className="min-h-screen flex flex-col justify-center py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full mb-12">
          <SectionHeader
            badge="FLAGSHIP ARCHITECTURES"
            title="THE NEURAL SHOWCASE"
            subtitle="Drag or scroll to inspect our 4 flagship foundation models in action."
            centered={false}
          />
        </div>

        <div className="w-full overflow-hidden">
          <div ref={targetRef} className="flex gap-8 px-6 md:px-12 w-[400vw] lg:w-[250vw]">
            {FLAGSHIP_MODELS.map((model, idx) => (
              <div
                key={model.id}
                data-cursor="view"
                data-cursor-text="INSPECT"
                className="w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[35vw] shrink-0 glass-card rounded-3xl p-8 flex flex-col justify-between group relative overflow-hidden"
              >
                <div
                  className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-500"
                  style={{ backgroundColor: model.color }}
                />

                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-[16/10] border border-white/10">
                  <img
                    src={model.image}
                    alt={model.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-transparent to-transparent opacity-70" />
                  
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {model.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest bg-black/60 backdrop-blur-md text-white border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-xs text-[#8e8e93] tracking-widest uppercase mb-1">
                    MODEL // 0{idx + 1}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-2">
                    {model.name}
                  </h3>
                  <p className="font-mono text-xs font-semibold mb-4" style={{ color: model.color }}>
                    {model.tagline}
                  </p>
                  <p className="text-xs sm:text-sm text-[#8e8e93] leading-relaxed mb-6 font-sans">
                    {model.description}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-4 border-t border-white/10 text-center">
                  {model.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="p-2 rounded-xl bg-white/5 border border-white/5">
                      <div className="font-mono text-[10px] text-[#55555c] uppercase">{stat.label}</div>
                      <div className="font-mono text-xs font-bold text-white">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
