import React, { useState } from 'react';
import { Cpu, Eye, Zap, Sparkles, ChevronRight, Check } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { SERVICES } from '../../constants';

export const ServicesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="w-8 h-8 text-[#ff3b30]" />;
      case 'Eye':
        return <Eye className="w-8 h-8 text-[#00f0ff]" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-[#a855f7]" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-[#22c55e]" />;
      default:
        return <Cpu className="w-8 h-8 text-[#ff3b30]" />;
    }
  };

  return (
    <section id="services" className="relative py-28 md:py-40 bg-[#050505] bg-grid-pattern bg-noise overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="CAPABILITIES & SPECIFICATIONS"
          title="AUTONOMOUS COGNITIVE SERVICES"
          subtitle="Enterprise-grade neural modules designed for ultra-low latency, multi-agent orchestration, and spatial visual rendering."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, index) => {
            const isExpanded = expandedId === service.id;
            return (
              <GlassCard
                key={service.id}
                cursorText="EXPAND"
                glowColor={index % 2 === 0 ? 'red' : 'cyan'}
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center border border-white/10">
                      {getIcon(service.iconName)}
                    </div>
                    <span className="font-mono text-xs text-[#55555c] tracking-widest font-bold">
                      0{index + 1} // CAPABILITY
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="font-mono text-xs text-[#00f0ff] uppercase tracking-wider mb-4">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-[#8e8e93] leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-3 text-xs text-white/80 font-mono">
                        <span className="w-4 h-4 rounded-full bg-[#ff3b30]/20 flex items-center justify-center shrink-0 border border-[#ff3b30]/40">
                          <Check className="w-2.5 h-2.5 text-[#ff3b30]" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                  <div className="flex space-x-6">
                    {service.specs.map((spec, sIdx) => (
                      <div key={sIdx}>
                        <div className="font-mono text-[10px] text-[#55555c] uppercase">{spec.label}</div>
                        <div className="font-mono text-xs font-bold text-white">{spec.value}</div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-white hover:text-[#ff3b30] transition-colors"
                  >
                    <ChevronRight className={`w-4 h-4 transform transition-transform duration-300 ${isExpanded ? 'rotate-90 text-[#ff3b30]' : ''}`} />
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
