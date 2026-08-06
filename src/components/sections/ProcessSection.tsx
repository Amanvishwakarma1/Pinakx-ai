import React, { useState } from 'react';
import { Search, FileText, Layout, Code, ShieldCheck, Rocket, Activity, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { PROCESS_STEPS } from '../../constants';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const getIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-5 h-5" style={{ color }} />;
      case 'FileText':
        return <FileText className="w-5 h-5" style={{ color }} />;
      case 'Layout':
        return <Layout className="w-5 h-5" style={{ color }} />;
      case 'Code':
        return <Code className="w-5 h-5" style={{ color }} />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" style={{ color }} />;
      case 'Rocket':
        return <Rocket className="w-5 h-5" style={{ color }} />;
      case 'Activity':
        return <Activity className="w-5 h-5" style={{ color }} />;
      default:
        return <Code className="w-5 h-5" style={{ color }} />;
    }
  };

  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <section id="process" className="relative py-28 md:py-40 bg-[#050505] bg-grid-pattern bg-noise overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeader
          badge="DEVELOPMENT ENERGY TRAJECTORY"
          title="THE 7-STEP ENGINEERING PIPELINE"
          subtitle="How PinakXAI transforms raw product visions into production-grade, hyper-scaled digital architectures."
        />

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-12">
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={item.step}
                onClick={() => setActiveStepIndex(idx)}
                data-cursor="magnetic"
                className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 border ${
                  isActive
                    ? 'bg-[#151515] border-[#5B5FFF] shadow-indigo scale-105'
                    : 'glass-panel border-white/10 opacity-70 hover:opacity-100'
                }`}
              >
                <span className="font-mono text-xs font-bold mb-2" style={{ color: item.color }}>
                  {item.step}
                </span>
                <div className="mb-2">{getIcon(item.icon, item.color)}</div>
                <span className="font-display text-xs font-bold text-white tracking-wider">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>

        <GlassCard cursorText="STEP" className="max-w-4xl mx-auto relative p-8 md:p-12 border border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-white/10 gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: activeStep.color }}>
                STAGE // {activeStep.step} — {activeStep.subtitle}
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold font-display text-white mt-1">
                {activeStep.title}
              </h3>
            </div>
            <div className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center border border-white/10 shrink-0">
              {getIcon(activeStep.icon, activeStep.color)}
            </div>
          </div>

          <p className="text-base text-[#BBBBBB] leading-relaxed mb-8 font-sans">
            {activeStep.description}
          </p>

          <div>
            <h4 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4">
              KEY DELIVERABLES
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeStep.deliverables.map((del, dIdx) => (
                <div key={dIdx} className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-center space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: activeStep.color }} />
                  <span className="font-mono text-xs text-white">{del}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
};
