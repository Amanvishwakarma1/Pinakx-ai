import React, { useEffect, useRef } from 'react';
import { Target, Shield, Crosshair } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { TIMELINE_EVENTS } from '../../constants';
import { initImageRevealAnimation } from '../../animations/gsapHelper';

export const AboutSection: React.FC = () => {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current) {
      initImageRevealAnimation(imageRef.current);
    }
  }, []);

  return (
    <section id="about" className="relative py-28 md:py-40 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="BRAND PHILOSOPHY & GEOMETRY"
          title="THE ARCHITECTURE OF PRECISION"
          subtitle="PinakXAI translates the foundational principles of precision, strength, control, and discipline into modern software engineering."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-32">
          <div className="lg:col-span-6 relative">
            <div
              ref={imageRef}
              data-cursor="view"
              data-cursor-text="GEOMETRY"
              className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3]"
            >
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop"
                alt="PinakXAI Precision Core"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel border border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#5B5FFF]/20 flex items-center justify-center border border-[#5B5FFF]/40">
                    <Crosshair className="w-5 h-5 text-[#5B5FFF]" />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-bold text-white">PINAKA GEOMETRIC CORE</div>
                    <div className="font-mono text-xs text-[#BBBBBB]">Golden Ratio & Tension Lines</div>
                  </div>
                </div>
                <div className="font-mono text-xs text-[#00E5FF] font-bold">ALIGNED</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col space-y-8">
            <h3 className="text-3xl sm:text-4xl font-bold font-display text-white leading-tight">
              Software is not just written. <span className="text-gradient-indigo">It is engineered with intent.</span>
            </h3>
            
            <p className="text-[#BBBBBB] font-sans text-base sm:text-lg leading-relaxed">
              Inspired by the ancient geometry of focused trajectory and stability, PinakXAI builds enterprise digital systems designed to withstand global scale, eliminate noise, and execute with absolute clarity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl glass-panel border border-white/5 flex items-start space-x-3">
                <Target className="w-5 h-5 text-[#5B5FFF] shrink-0 mt-1" />
                <div>
                  <h4 className="font-mono text-sm font-bold text-white mb-1">Laser Trajectory</h4>
                  <p className="text-xs text-[#BBBBBB]">Zero detour scope alignment delivering immediate high-velocity impact.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl glass-panel border border-white/5 flex items-start space-x-3">
                <Shield className="w-5 h-5 text-[#00E5FF] shrink-0 mt-1" />
                <div>
                  <h4 className="font-mono text-sm font-bold text-white mb-1">Unyielding Strength</h4>
                  <p className="text-xs text-[#BBBBBB]">Fault-tolerant microservice meshes built for 99.999% SLA stability.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10">
          <div className="text-center mb-16">
            <h3 className="text-2xl font-mono tracking-widest text-white uppercase font-bold">
              THE 4 FOUNDATIONAL PILLARS
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TIMELINE_EVENTS.map((event) => (
              <GlassCard key={event.year} cursorText="PILLAR" className="relative">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-mono text-xl font-bold text-[#5B5FFF]">
                    {event.year}
                  </span>
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest bg-white/5 text-[#BBBBBB] border border-white/10">
                    {event.badge}
                  </span>
                </div>
                <h4 className="font-display font-bold text-xl text-white mb-3">
                  {event.title}
                </h4>
                <p className="text-xs text-[#BBBBBB] leading-relaxed mb-6 font-sans">
                  {event.description}
                </p>
                <div className="font-mono text-xs font-bold text-[#00E5FF] border-t border-white/5 pt-4">
                  {event.stats}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
