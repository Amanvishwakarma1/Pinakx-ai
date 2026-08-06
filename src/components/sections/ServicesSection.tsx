import React, { useState } from 'react';
import { Globe, Smartphone, Cpu, Server, Layers, ChevronRight, Check } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { SERVICES } from '../../constants';

export const ServicesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(SERVICES[0].id);

  const getIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-8 h-8" style={{ color }} />;
      case 'Smartphone':
        return <Smartphone className="w-8 h-8" style={{ color }} />;
      case 'Cpu':
        return <Cpu className="w-8 h-8" style={{ color }} />;
      case 'Server':
        return <Server className="w-8 h-8" style={{ color }} />;
      case 'Layers':
        return <Layers className="w-8 h-8" style={{ color }} />;
      default:
        return <Globe className="w-8 h-8" style={{ color }} />;
    }
  };

  const getCardGlowClass = (energyType: string) => {
    switch (energyType) {
      case 'purple':
        return 'glass-card-purple';
      case 'cyan':
        return 'glass-card-cyan';
      case 'gold':
        return 'glass-card-gold';
      case 'blue':
        return 'glass-card-blue';
      default:
        return 'glass-card';
    }
  };

  return (
    <section id="services" className="relative py-28 md:py-40 bg-[#050505] bg-grid-pattern bg-noise overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="ENERGY SIGNATURE MODULES"
          title="WORLD-CLASS ENGINEERING CAPABILITIES"
          subtitle="Modular, production-ready software solutions engineered for extreme performance, security, and global scale."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <GlassCard
                key={service.id}
                cursorText="MODULE"
                className={`flex flex-col justify-between ${getCardGlowClass(service.energyType)}`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-16 h-16 rounded-2xl glass-panel flex items-center justify-center border border-white/10">
                      {getIcon(service.iconName, service.energyColor)}
                    </div>
                    <span
                      className="font-mono text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 glass-panel font-bold"
                      style={{ color: service.energyColor }}
                    >
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-display text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#BBBBBB] leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-3 text-xs text-white/80 font-mono">
                        <span
                          className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 border"
                          style={{ backgroundColor: `${service.energyColor}20`, borderColor: `${service.energyColor}40` }}
                        >
                          <Check className="w-2.5 h-2.5" style={{ color: service.energyColor }} />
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
                        <div className="font-mono text-[10px] text-[#777777] uppercase">{spec.label}</div>
                        <div className="font-mono text-xs font-bold text-white">{spec.value}</div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setExpandedId(isExpanded ? null : service.id)}
                    className="w-8 h-8 rounded-full glass-panel flex items-center justify-center text-white hover:text-[#5B5FFF] transition-colors"
                  >
                    <ChevronRight className={`w-4 h-4 transform transition-transform duration-300 ${isExpanded ? 'rotate-90 text-[#5B5FFF]' : ''}`} />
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
